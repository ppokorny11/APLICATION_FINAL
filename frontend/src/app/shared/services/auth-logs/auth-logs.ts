import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { interval } from 'rxjs';
import { AUTH } from '../../../constants/auth.services';
import { ICONS } from '../../../constants/icons';
import { ApiService } from '../../../core/services/api.service';
import { CommonModule } from '@angular/common';
import { GLOBAL } from '../../../constants/global'; 
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-auth-logs',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './auth-logs.html',
  styleUrls: ['./auth-logs.css', '../../css/forms.css'],
})

export class AuthLogs implements OnInit {

  readonly AUDIT = AUTH;
  readonly ICON = ICONS;
  readonly GLOBAL = GLOBAL;

  title = signal(this.AUDIT.AUTH_LOGS.TITLE);

  private api = inject(ApiService);

  contacts = signal<any[]>([]);
  search = signal('');
  total = signal(0);
  page = signal(1);
  limit = signal(10);

  sort = signal('id');
  dir = signal<'asc' | 'desc'>('desc');

  constructor( ){ }

  authLogs = signal<any[]>([]);

  ngOnInit() {
    this.load();
    //setInterval(() => this.load(), 10000);
    /*
    interval(10000).subscribe(() => {
      this.load();
    });
    */
  }

  load() {
    this.api.get('/api/auth-logs', {
      params: {
        search: this.search(),
        page: this.page(),
        limit: this.limit(),
        sort: this.sort(),
        dir: this.dir()
      }
    }).subscribe((res: any) => {
      //console.log(res.data);
      this.authLogs.set(res.data);
      this.total.set(res.total);
    });
  }

  changeLimit(value: number) {
    this.limit.set(value);
    this.page.set(1);
    this.load();
  }

  // SEARCH
  private searchTimeout: any;

  onSearch(value: string) {
    this.search.set(value);

    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.load();
    }, 300);
  }

  /* SORTING */
  changeSort(field: string) {
    if (this.sort() === field) {
      this.dir.set(this.dir() === 'asc' ? 'desc' : 'asc');
    } else {
      this.sort.set(field);
      this.dir.set('asc');
    }

    this.load();
  }

  /* PAGGINATOR */
  totalPages = computed(() => Math.ceil(this.total() / this.limit()));

  next() {
    if (this.page() < this.totalPages()) {
      this.page.set(this.page() + 1);
      this.load();
    }
  }

  prev() {
    if (this.page() > 1) {
      this.page.set(this.page() - 1);
      this.load();
    }
  }

}
