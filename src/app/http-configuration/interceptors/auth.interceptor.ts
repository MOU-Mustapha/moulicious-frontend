import {
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { FacadeService } from '../../core/services/facade.service';
import {
  BehaviorSubject,
  catchError,
  filter,
  finalize,
  Observable,
  switchMap,
  take,
  throwError,
} from 'rxjs';
import { IRefreshToken } from '../../core/models/refreshToken';
import { Router } from '@angular/router';

let totalRequests: number = 0;
let completedRequests: number = 0;
let errorMessage: string | null;

let isRefreshing = false;
let refreshTokenSubject: BehaviorSubject<string | null> = new BehaviorSubject<
  string | null
>(null);

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  let requests: HttpRequest<any>[] = [];
  const facade = inject(FacadeService);
  const router = inject(Router);
  let clonedReq = req.clone({});
  requests.push(req);
  if (
    !req.url.includes('Products/GetAll?searchKey=') &&
    !req.url.includes('Notifications') &&
    !req.url.includes('GetChatUsers')
  ) {
    facade.loaderService.show();
  }
  if (facade.authService.getToken() && !req.url.includes('Auth/Login')) {
    clonedReq = clonedReq.clone({
      setHeaders: {
        Authorization: `Bearer ${facade.authService.getToken()}`,
      },
    });
  }
  totalRequests++;
  const removeRequest = (req: HttpRequest<any>) => {
    const i = requests.indexOf(req);
    if (i >= 0) {
      requests.splice(i, 1);
      completedRequests++;
    }
    if (requests.length > 0) {
      facade.loaderService.show();
    } else {
      facade.loaderService.hide();
    }
  };
  const addTokenHeader = (request: HttpRequest<any>, token: string) => {
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  };
  const handle401Error = (
    request: HttpRequest<any>,
    next: HttpHandlerFn
  ): Observable<HttpEvent<any>> => {
    if (!isRefreshing) {
      isRefreshing = true;
      refreshTokenSubject.next(null);
      const refreshToken: IRefreshToken = {
        refreshToken: facade.authService.getUser()?.refreshToken,
      };
      return facade.authService.refreshToken(refreshToken).pipe(
        catchError((err) => {
          isRefreshing = false;
          refreshTokenSubject.next(null);
          facade.authService.removeUser();
          errorMessage =
            err.error?.message ?? 'Something went wrong, Please login again';
          router.navigate(['/login']);
          return throwError(() => err);
        }),
        switchMap(({ data }) => {
          isRefreshing = false;
          refreshTokenSubject.next(data?.token);
          facade.authService.setUser(data);
          if (router.url.includes('administration')) {
            facade.signalRService.startConnection();
          }
          return next(addTokenHeader(request, data.token)).pipe(
            catchError((retryErr) => {
              errorMessage =
                retryErr.error?.message ??
                'Something went wrong, Please try again later';
              return throwError(() => retryErr);
            })
          );
        })
      );
    }
    return refreshTokenSubject.pipe(
      filter((token) => token !== null),
      take(1),
      switchMap((token) => {
        if (!token) {
          return throwError(
            () => new Error('Something went wrong, Please login again')
          );
        }
        return next(addTokenHeader(request, token)).pipe(
          catchError((retryErr) => {
            errorMessage =
              retryErr.error?.message ??
              'Something went wrong, Please try again later';
            return throwError(() => retryErr);
          })
        );
      })
    );
  };
  return next(clonedReq).pipe(
    catchError((err) => {
      if (err.status == 401) {
        return handle401Error(clonedReq, next);
      } else if (err.status === 403) {
        errorMessage = 'You are not authorized to take this action';
      } else {
        errorMessage =
          err.error.message ?? 'Something went wrong, Please try again later';
      }
      return throwError(() => err);
    }),
    finalize(() => {
      removeRequest(req);
      if (totalRequests === completedRequests && errorMessage) {
        facade.dialogService.showDialog('Error Found', errorMessage);
        errorMessage = null;
        totalRequests = 0;
        completedRequests = 0;
      }
    })
  );
};
