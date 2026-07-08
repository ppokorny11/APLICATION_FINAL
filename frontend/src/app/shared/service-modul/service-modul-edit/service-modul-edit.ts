import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { ExchangerStation } from '../../../constants/exchangerStation';
import { SERVICE_MODULES } from '../../../constants/service.modul';
import { ICONS } from '../../../constants/icons';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-service-modul-edit',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './service-modul-edit.html',
  styleUrls: ['../css/service.css', '../../css/forms.css'],
})
export class ServiceModulEdit {
  // constants
  readonly ICON = ICONS;
  readonly SERVICE = SERVICE_MODULES;
  readonly EXCHANGER = ExchangerStation;

  // buttons
  button_add = signal(this.SERVICE.BUTTONS.EDIT);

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
    realization_date: [''],
    created_by: [this.auth.user().id]
  });

  get fc() {
    return this.form.controls;
  }

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.get(`/api/service-orders/${this.id}`).subscribe((res: any) => {
      this.form.patchValue(res);
    });

    this.getExchangerData();
    this.getUsers();
    this.sendEmailActive();
  }

  // -------------
  save() {
    if (this.form.invalid) return;

    this.api.put(`/api/service-orders/${this.id}`, this.form.value).subscribe(() => {      
      alert(this.SERVICE.TITLES.SERVICE_MODULES_EDIT_MESSAGE);
      this.router.navigate(['/service/list']);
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

  // is sending email active
  isEmailSendActive = signal<any[]>([]);

  sendEmailActive() {
    this.api.get('/api/service-orders/send-active').subscribe((res: any) => {
      this.isEmailSendActive.set(res);
    });
  }
  // send notification
  isSendingEmail = signal(false);

  sendNotification() {
    this.isSendingEmail.set(true);
    this.api.post(`/api/service-orders/send-notification/${this.id}`, {})
    .pipe(finalize(() => this.isSendingEmail.set(false)))
    .subscribe(() => {
      alert(this.SERVICE.MESSAGES.NOTIFICATION_EMAIL_SEND);
      this.router.navigate(['/service/list']);
    });
  }
}
