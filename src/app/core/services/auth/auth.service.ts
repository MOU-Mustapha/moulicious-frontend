import { Injectable } from '@angular/core';
import { HttpClientService } from '../../../http-configuration/http/http-client.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { IAuth } from '../../models/auth';
import { IAuthResponse } from '../../models/authResponse';
import { IRefreshToken } from '../../models/refreshToken';
import { IAuthUser } from '../../models/user';
import { IRegisterResponse } from '../../models/registerResponse';
import {
  IConfirmEmail,
  IForgetPassword,
  ISendOTP,
} from '../../models/forgetPassword';
import { IChangePassword } from '../../models/changePassword';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(
    private readonly http: HttpClientService,
    private readonly router: Router,
    private readonly toasterService: ToastrService
  ) {}
  setUser(user: IAuthUser) {
    localStorage.setItem('mouUser', JSON.stringify(user));
  }
  getUser(): IAuthUser {
    return JSON.parse(localStorage.getItem('mouUser')!);
  }
  getToken() {
    return this.getUser() ? this.getUser().token : null;
  }
  removeUser() {
    localStorage.removeItem('mouUser');
  }
  isLoggedIn(): boolean {
    return !!this.getUser();
  }
  logout() {
    localStorage.removeItem('mouUser');
    this.router.navigate(['/']);
  }
  register(body: IAuth): Observable<IRegisterResponse> {
    return this.http.post<IRegisterResponse>(body, '/api/Auth/Register');
  }
  forgetPassword(body: IForgetPassword): Observable<IRegisterResponse> {
    return this.http.put<IRegisterResponse>(body, '/api/Auth/ForgetPassword');
  }
  ConfirmEmail(body: IConfirmEmail): Observable<IRegisterResponse> {
    return this.http.post<IRegisterResponse>(body, '/api/Auth/ConfirmEmail');
  }
  validateOtp(body: ISendOTP): Observable<IRegisterResponse> {
    return this.http.post<IRegisterResponse>(body, '/api/Auth/ValidateOTP');
  }
  changePassword(
    userId: number,
    body: IChangePassword
  ): Observable<IAuthResponse> {
    return this.http.put<IAuthResponse>(
      body,
      `/api/Users/ChangePassword/${userId}`
    );
  }
  login(body: IAuth): Observable<IAuthResponse> {
    return this.http.post<IAuthResponse>(body, '/api/Auth/Login');
  }
  refreshToken(body: IRefreshToken): Observable<IAuthResponse> {
    return this.http.post<IAuthResponse>(body, '/api/Auth/RefreshToken');
  }
  checkLogin(): boolean {
    if (!this.isLoggedIn()) {
      this.toasterService.warning(
        'Please login to to complete this action',
        'Warning',
        {
          closeButton: true,
          timeOut: 2000,
          positionClass: 'toast-bottom-right',
        }
      );
      return false;
    }
    return true;
  }
}
