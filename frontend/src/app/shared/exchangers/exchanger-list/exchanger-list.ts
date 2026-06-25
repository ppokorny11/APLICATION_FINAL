import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ExchangerStation } from '../../../constants/exchangerStation';
import { ICONS } from '../../../constants/icons';
import { GLOBAL } from '../../../constants/global';
import { ApiService } from '../../../core/services/api.service';
import { Router } from '@angular/router';
import { ConfirmModal } from '../../confirm-modal/confirm-modal';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-exchanger-list',
  standalone: true,
  imports: [CommonModule, ConfirmModal, FormsModule, ReactiveFormsModule],
  templateUrl: './exchanger-list.html',
  styleUrls: ['../css/exchanger.css', '../../css/forms.css'],
})

export class ExchangerList {

  readonly EXCHANGER = ExchangerStation;
  readonly ICON = ICONS;
  readonly GLOBAL = GLOBAL;
  title = signal(this.EXCHANGER.TITLE.EXCHNAGER_LIST);
  deleteTitle = signal(this.GLOBAL.CONFIRM.MESSAGE_DELETE_EXCHANGER);

  private api = inject(ApiService);
  private router = inject(Router);

  // Permissions
  auth = inject(AuthService);

  displayedColumns = [
    'id',
    'nazev_projektu',
  ];

  exchangers = signal<any[]>([]);

  constructor() { }

  ngOnInit() {
    this.load();
  }

  /* SEARCH AND SORTING */
  search = signal('');
  total = signal(0);
  page = signal(1);
  limit = signal(1000);

  sort = signal('id');
  dir = signal<'asc' | 'desc'>('desc');

  // confirm delete
  confirmVisible = signal(false);
  selectedExchanger = signal<any>(null);

  openDelete(exchanger: any) {
    this.selectedExchanger.set(exchanger);
    this.confirmVisible.set(true);
  }

  cancelDelete() {
    this.confirmVisible.set(false);
  }

  // -------------------
  confirmDelete() {
    const exchanger = this.selectedExchanger();

    this.api.delete(`/api/exchangers/${exchanger.id}`)
      .subscribe(() => {
        this.confirmVisible.set(false);
        this.load();
      });
  }

  // ===============================

  load() {
    this.api.get('/api/exchangers', {
      params: {
        search: this.search(),
        page: this.page(),
        limit: this.limit(),
        sort: this.sort(),
        dir: this.dir()
      }
    }).subscribe((res: any) => {
      this.exchangers.set(res.data);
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

  editExchanger(row: any) {
    return this.router.navigate(['/exchanger/basic/', row.id]);
  }

  // ---------
  addExchanger() {
    return this.router.navigate(['/exchanger/basic']);
  }

  // TOGGLE ACTIVATION - CHECKBOX 
  toggleActive(station: any) {

    const newState = station.is_active == 1 ? 0 : 1;

    this.api.put(`/api/exchangers/active/${station.id}`, {
      is_active: newState
    }).subscribe({

      next: () => {
        station.is_active = newState;
        this.load();
      },

      error: (err) => {
        console.error(err);
        alert('Nepodařilo se změnit stav stanice');
      }

    });

  }

}
