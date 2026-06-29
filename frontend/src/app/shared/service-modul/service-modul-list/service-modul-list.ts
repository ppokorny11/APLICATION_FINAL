import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ConfirmModal } from '../../confirm-modal/confirm-modal';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ICONS } from '../../../constants/icons';
import { GLOBAL } from '../../../constants/global';
import { SERVICE_MODULES } from '../../../constants/service.modul';
import { AuthService } from '../../../core/services/auth.service';
import { ApiService } from '../../../core/services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-service-modul-list',
  imports: [CommonModule, ConfirmModal, FormsModule, ReactiveFormsModule],
  templateUrl: './service-modul-list.html',
  styleUrls: ['../css/service.css', '../../css/forms.css'],
})
export class ServiceModulList {

  // CONSTANTS
  readonly ICON = ICONS;
  readonly GLOBAL = GLOBAL;
  readonly SERVICE = SERVICE_MODULES;
  deleteTitle = signal(this.SERVICE.DELETE.TITLE);

  // Inject
  auth = inject(AuthService);
  private api = inject(ApiService);
  private router = inject(Router);

  services = signal<any[]>([]);

  constructor() { }

  ngOnInit() {
    this.load();
  }

  // selected labels values
  statusLabels: Record<string, string> = {
    new: this.SERVICE.STATUE_TYPES.NEW,
    realization: this.SERVICE.STATUE_TYPES.REALIZATION,
    done: this.SERVICE.STATUE_TYPES.DONE,
    cancel: this.SERVICE.STATUE_TYPES.CANCEL
  };

  priorityLabels: Record<string, string> = {
    low: this.SERVICE.PRIORITY_TYPES.LOW,
    normal: this.SERVICE.PRIORITY_TYPES.NORMAL,
    high: this.SERVICE.PRIORITY_TYPES.HIGHT,
    critical: this.SERVICE.PRIORITY_TYPES.CRITICAL
  };

  serviceTypeLabels: Record<string, string> = {
    planned_service: this.SERVICE.SERVICE_TYPES.PLANNED,
    repair: this.SERVICE.SERVICE_TYPES.REPAIR,
    control: this.SERVICE.SERVICE_TYPES.CONTROL,
    maintenance: this.SERVICE.SERVICE_TYPES.MAINTENANCE,
    reclamation: this.SERVICE.SERVICE_TYPES.RECLAMAITION
  };

  // DELETE TEXTS
  stationId = signal(this.SERVICE.FORM.STATION_ID);
  serviceTypes = signal(this.SERVICE.FORM.SERVICE_TYPE);
  subject = signal(this.SERVICE.FORM.SUBJECT);

  /* SEARCH AND SORTING */
  search = signal('');
  total = signal(0);
  page = signal(1);
  limit = signal(1000);

  sort = signal('id');
  dir = signal<'asc' | 'desc'>('desc');

  //
  editService(row: any) {
    return this.router.navigate(['/service/edit/', row.id]);
  }
  // confirm delete
  confirmVisible = signal(false);
  selectedServices = signal<any>(null);

  openDelete(service: any) {
    this.selectedServices.set(service);
    this.confirmVisible.set(true);
  }

  cancelDelete() {
    this.confirmVisible.set(false);
  }
 

  // -------------------
  confirmDelete() {
    const service = this.selectedServices();

    this.api.delete(`/api/service-orders/${service.id}`)
      .subscribe(() => {
        this.confirmVisible.set(false);
        this.load();
      });
  }

  // ===============================

  load() {
    this.api.get('/api/service-orders', {
      params: {
        search: this.search(),
        page: this.page(),
        limit: this.limit(),
        sort: this.sort(),
        dir: this.dir()
      }
    }).subscribe((res: any) => {
      console.log(res.data);
      this.services.set(res.data);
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
    return this.router.navigate(['/service/edit/', row.id]);
  }

  // ---------
  addExchanger() {
    return this.router.navigate(['/service/create']);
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
