import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { FacadeService } from '../services/facade.service';

export const authGuard: CanMatchFn = (route) => {
  const facade = inject(FacadeService);
  const router = inject(Router);
  let data: any = route.data;
  const checkLogin = (): boolean => {
    if (
      facade.authService.isLoggedIn() &&
      facade.permissionsService.hasPermission(data.roles)
    ) {
      return true;
    }
    router.navigate(['/']);
    return false;
  };
  return checkLogin();
};
