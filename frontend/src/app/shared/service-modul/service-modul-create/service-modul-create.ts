import { Component, inject, signal } from '@angular/core';
import { ICONS } from '../../../constants/icons';
import { SERVICE_MODULES } from '../../../constants/service.modul';
import { ExchangerStation } from '../../../constants/exchangerStation';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-service-modul-create',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './service-modul-create.html',
  styleUrls: ['../css/service.css', '../../css/forms.css'],
})

export class ServiceModulCreate {

  // constants
  readonly ICON = ICONS;
  readonly SERVICE = SERVICE_MODULES;
  readonly EXCHANGER = ExchangerStation;

  // buttons
  button_add = signal(this.SERVICE.BUTTONS.ADD);

  // injected services
  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  auth = inject(AuthService);

  // form
  id!: number;

  form = this.fb.group({
    station_id: ['', Validators.required],
    user_id: [''],
    service_type: ['', Validators.required],
    priority: ['normal', Validators.required],
    status: ['new'],
    subject: ['', Validators.required],
    description: [''],
    planned_date: [''],
    created_by: [this.auth.user().id]
  });

  get fc() {
    return this.form.controls;
  }

  ngOnInit() {
    this.getExchangerData();
    this.getUsers();
  }

  // -------------
  save() {

    if (this.form.invalid) return;

    //console.log('ODESÍLÁM', this.form.value);
    //console.log('Created by:', this.auth.user());

    this.api.post('/api/service-orders', this.form.value)
      .subscribe({

        next: (res) => {

          //console.log('OK', res);

          alert(this.SERVICE.TITLES.SERVICE_MODULES_ADD_MESSAGE);

          this.router.navigate(['/service/list']);
        },

        error: (err) => {

          console.error('CHYBA BACKENDU', err);

        }

      });

  }

  serviceList() {
    this.router.navigate(['/service/list']);
  }

  // get users for select
  users = signal<any[]>([]);

  getUsers() {
    this.api.get('/api/service-orders/users').subscribe((res: any) => {
      this.users.set(res);
    });
  }

  // get exchanger data for select
  exchangerData = signal<any[]>([]);

  getExchangerData() {
    this.api.get('/api/service-orders/exchanger-data').subscribe((res: any) => {
      this.exchangerData.set(res);
    });
  }

}

