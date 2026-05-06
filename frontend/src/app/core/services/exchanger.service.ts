import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })

export class ExchangerService {

    patch(arg0: string) {
      throw new Error('Method not implemented.');
    }

    private api = inject(ApiService);

    list(search = '') {
        return this.api.get('/api/exchangers?search=' + search);
    }

    create(data: any) {
        return this.api.post('/api/exchangers/basic', data);
    }

    update(id: number, data: any) {
        return this.api.put('/api/exchangers/basic/' + id, data);
    }

    get(id: number) {
        return this.api.get('/api/exchangers/' + id);
    }
}