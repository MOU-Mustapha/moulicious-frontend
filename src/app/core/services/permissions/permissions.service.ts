import { Injectable } from '@angular/core';
import { FacadeService } from '../facade.service';

@Injectable({
  providedIn: 'root',
})
export class PermissionsService {
  constructor(private readonly facade: FacadeService) {}
  hasPermission(roles: string[]): boolean {
    return roles.includes(this.facade.authService.getUser()?.roleName);
  }
}
