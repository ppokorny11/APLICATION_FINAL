import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })

export class ContactService {

    patch(arg0: string) {
      throw new Error('Method not implemented.');
    }

    private api = inject(ApiService);

    list(search = '') {
        return this.api.get('/api/stations-old?search=' + search);
    }

    create(data: any) {
        return this.api.post('/api/stations-old', data);
    }

    update(id: number, data: any) {
        return this.api.put('/api/stations-old/' + id, data);
    }

    get(id: number) {
        return this.api.get('/api/stations-old/' + id);
    }
}