import { Component, computed, inject, signal } from '@angular/core';
import { PERMISSION_LABELS } from '../../../constants/permission';
import { UserService } from '../../../core/services/user.service';
import { USER } from '../../../constants/user';
import { GLOBAL } from '../../../constants/global';
import { ICONS } from '../../../constants/icons';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../../core/services/api.service';
import { Router } from '@angular/router';
import { ConfirmModal } from '../../confirm-modal/confirm-modal';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, ConfirmModal],
  templateUrl: './user-list.html',
  styleUrl: '../../css/forms.css',
})
export class UserList {
  readonly USER = USER;
  readonly GLOBAL = GLOBAL;
  readonly ICON = ICONS;

  title = signal(USER.FORM.USER_LIST);
  deleteTitle = signal(GLOBAL.CONFIRM.MESSAGE_DELETE_USER);

  // permissions no button
  auth = inject(AuthService);

  constructor(private http: HttpClient, private api: ApiService, private router: Router) { }

  users = signal<any[]>([]);
  search = signal('');
  total = signal(0);
  page = signal(1);
  limit = 1000;

  sort = signal('id');
  dir = signal<'asc' | 'desc'>('desc');

  // confirm
  confirmVisible = signal(false);
  selectedUser = signal<any>(null);

  openDelete(user: any) {
    this.selectedUser.set(user);
    this.confirmVisible.set(true);
  }

  cancelDelete() {
    this.confirmVisible.set(false);
  }

  ngOnInit() {
    this.load();
  }

  load() {
    this.api.get('/api/users', {
      params: {
        search: this.search(),
        page: this.page(),
        limit: this.limit,
        sort: this.sort(),
        dir: this.dir()
      }
    }).subscribe((res: any) => {
      this.users.set(res.data);
      this.total.set(res.total-1);
    });
  }

  userDeactivate(user: any) {
    this.api.put(`/api/users/deactiv/${user.id}`, {})
      .subscribe(() => {
        //console.log(user.id);
        this.load();
      });
  }

  userActivate(user: any) {
    this.api.put(`/api/users/activ/${user.id}`, {})
      .subscribe(() => {
        //console.log(user.id);
        this.load();
      });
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

  label(p: string) {
    return PERMISSION_LABELS[p] || p;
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
  totalPages = computed(() => Math.ceil(this.total() / this.limit));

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

  editUser(userId: number) {
    return this.router.navigate(['user/edit/', userId]);
  }

  confirmDelete() {
    const user = this.selectedUser();

    this.api.delete(`/api/users/${user.id}`)
      .subscribe(() => {
        this.confirmVisible.set(false);
        this.load();
      });
  }

  addUser() {
    return this.router.navigate(['/user/create']);
  }

}
