import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { GLOBAL } from '../../../constants/global';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './forgot-password.html',
  styleUrl: '../css/login.css',
})
export class ForgotPassword {

  readonly GLOBAL = GLOBAL;
  year = new Date().getFullYear();
  YEAR = signal(this.year);

  private fb = inject(FormBuilder);
  private api = inject(ApiService);

  loading = false;
  message = '';

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]]
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    this.api.post('/api/request-password', this.form.value)
      .subscribe({
        next: () => {
          this.loading = false;
          this.message = this.GLOBAL.MESSAGES.RESET_SEND;
        },
        error: () => {
          this.loading = false;
          this.message = this.GLOBAL.MESSAGES.RESET_ERROR;
        }
      });
  }
}
