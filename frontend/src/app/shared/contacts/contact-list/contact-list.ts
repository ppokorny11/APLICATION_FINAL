import { Component, computed, inject, signal } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { Router } from '@angular/router';
import { OTHERS } from '../../../constants/others';
import { ICONS } from '../../../constants/icons';
import { GLOBAL } from '../../../constants/global';
import { CommonModule } from '@angular/common';
import { ConfirmModal } from '../../confirm-modal/confirm-modal';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [CommonModule, ConfirmModal],
  templateUrl: './contact-list.html',
  styleUrl: '../../css/forms.css',
})

export class ContactList {

  readonly CONTACT = OTHERS;
  readonly ICON = ICONS;
  readonly GLOBAL = GLOBAL;

  title = signal(this.CONTACT.CONTACTS.TITLE_LIST);
  deleteTitle = signal(this.GLOBAL.CONFIRM.MESSAGE_DELETE_CONTACT);

  private api = inject(ApiService);
  private router = inject(Router);

  // permissions
  auth = inject(AuthService);

  contacts = signal<any[]>([]);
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
    this.api.get('/api/contacts', {
      params: {
        search: this.search(),
        page: this.page(),
        limit: this.limit,
        sort: this.sort(),
        dir: this.dir()
      }
    }).subscribe((res: any) => {
      this.contacts.set(res.data);
      this.total.set(res.total);
    });
  }

  // -------------------
  edit(id: number) {
    this.router.navigate(['/contact/edit', id]);
  }

  // -------------------
  confirmDelete() {
    const user = this.selectedUser();

    this.api.delete(`/api/contacts/${user.id}`)
      .subscribe(() => {
        this.confirmVisible.set(false);
        this.load();
      });
  }

  // ---------
  addContact() {
    return this.router.navigate(['/contact/create']);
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

}
