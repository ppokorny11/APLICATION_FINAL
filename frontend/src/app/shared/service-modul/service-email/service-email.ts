import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SERVICE_MODULES } from '../../../constants/service.modul';
import { ICONS } from '../../../constants/icons';
import { GLOBAL } from '../../../constants/global';
import { AuthService } from '../../../core/services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-service-email',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './service-email.html',
  styleUrls: ['../css/service.css', '../../css/forms.css'],
})

export class ServiceEmail {

  // CONSTANTS
  readonly SERVICE = SERVICE_MODULES
  readonly ICON = ICONS;
  readonly GLOBAL = GLOBAL;

  // injected services
  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  auth = inject(AuthService);

  // form
  idSettings!: number;
  idEmail!: number;

  // /api/service-orders/email-addresses

  // set email notification settings
  send = this.fb.group({
    send_email: [''],
    send_technician: ['']
  });

  get fc() {
    return this.send.controls;
  }

  emails = this.fb.group({
    email_1: [''],
    is_active_1: [''],
    description_1: [''],
    email_2: [''],
    is_active_2: [''],
    description_2: [''],
    email_3: [''],
    is_active_3: [''],
    description_3: [''],
    email_4: [''],
    is_active_4: [''],
    description_4: [''],
    email_5: [''],
    is_active_5: [''],
    description_5: [''],
    email_6: [''],
    is_active_6: [''],
    description_6: ['']
  });

  get fe() {
    return this.emails.controls;
  }

  ngOnInit() {
    this.idSettings = Number(this.idSettings = 1)
    this.api.get(`/api/service-orders/email-settings/${this.idSettings}`).subscribe((res: any) => {
      this.send.patchValue(res);
    });

    this.api.get(`/api/service-orders/email-addresses`).subscribe((data: any) => {
      this.emails.patchValue({

        email_1: data[0]?.email_address,
        is_active_1: data[0]?.is_active,
        description_1: data[0]?.description,

        email_2: data[1]?.email_address,
        is_active_2: data[1]?.is_active,
        description_2: data[1]?.description,

        email_3: data[2]?.email_address,
        is_active_3: data[2]?.is_active,
        description_3: data[2]?.description,

        email_4: data[3]?.email_address,
        is_active_4: data[3]?.is_active,
        description_4: data[3]?.description,

        email_5: data[4]?.email_address,
        is_active_5: data[4]?.is_active,
        description_5: data[4]?.description,

        email_6: data[5]?.email_address,
        is_active_6: data[5]?.is_active,
        description_6: data[5]?.description
      });

    })
  }

  setSend() {
    this.api.put(`/api/service-orders/email-settings/${this.idSettings}`, this.send.value).subscribe(() => {
      alert(this.SERVICE.MESSAGES.NOTIFICATIONS_ADDRESS_SET);
      this.router.navigate(['/service/email']);
    });

  }

  setEmails(id: number) {
    this.api.put(`/api/service-orders/email-addresses/${id}`, this.emails.value).subscribe(() => {
      alert(this.SERVICE.MESSAGES.NOTIFOCATION_EMAIL_ADDRESS_1 + id + this.SERVICE.MESSAGES.NOTIFOCATION_EMAIL_ADDRESS_2);
      this.router.navigate(['/service/email']);
    });
  }

  serviceList() {
    return this.router.navigate(['/service/list']);
  }
}
