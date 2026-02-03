import { CanActivateFn, Router } from '@angular/router';
import { FacadeService } from '../services/facade.service';
import { inject } from '@angular/core';

export const nonAuthGuard: CanActivateFn = (route, state) => {
  const facade = inject(FacadeService);
  const router = inject(Router);
  const checkLogin = (): boolean => {
    if (!facade.authService.isLoggedIn()) {
      return true;
    }
    router.navigate(['/']);
    return false;
  };
  return checkLogin();
};
