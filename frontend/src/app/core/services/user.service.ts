import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class UserService {
    patch(arg0: string) {
      throw new Error('Method not implemented.');
    }

    private api = inject(ApiService);

    list(search = '') {
        return this.api.get('/api/users?search=' + search);
    }

    create(data: any) {
        return this.api.post('/api/users', data);
    }

    update(id: number, data: any) {
        return this.api.put('/api/users/' + id, data);
    }

    toggle(id: number) {
        return this.api.post('/api/users/toggle', { id });
    }

    get(id: number) {
        return this.api.get('/api/users/' + id);
    }
}