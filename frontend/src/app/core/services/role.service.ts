import { inject, Injectable } from '@angular/core';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})

export class RoleService {

  private api = inject(ApiService);

  getRoles() {
    return this.api.get('/api/roles');
  }

  getRole(id: number) {
    return this.api.get('/api/roles/' + id);
  }

  getPermissions() {
    return this.api.get('/api/permissions');
  }

  updatePermissions(id: number, permissions: number[]) {
    return this.api.put('/api/roles/' + id + '/permissions', { permissions });
  }
}