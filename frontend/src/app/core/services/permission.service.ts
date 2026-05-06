import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PermissionService {

  getPermissions(): string[] {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user.permissions || [];
  }

  hasPermission(permission: string): boolean {
    return this.getPermissions().includes(permission);
  }
  
}
