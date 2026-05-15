import { Component, inject, OnInit, signal } from '@angular/core';
import { GLOBAL } from '../../../constants/global';
import { ApiService } from '../../../core/services/api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reset-password.html',
  styleUrl: '../css/login.css',
})
export class ResetPassword implements OnInit {

  readonly GLOBAL = GLOBAL;
  year = new Date().getFullYear();
  YEAR = signal(this.year);

  private fb = inject(FormBuilder);

  constructor(private api: ApiService, private route: ActivatedRoute, private router: Router) { };

  token = '';
  loading = false;
  message = '';
  strangePassword = '';
  error = signal('');

  form = this.fb.group({
    password: ['', [
      Validators.required,
      Validators.minLength(8),
      Validators.maxLength(16),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/)
    ]],
    confirmPassword: ['', Validators.required]
  }, { validators: this.passwordMatchValidator });

  ngOnInit() {
    this.token = this.route.snapshot.queryParamMap.get('token') || '';
  }

  passwordMatchValidator(group: AbstractControl) {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;

    return pass === confirm ? null : { mismatch: true };
  }

  get passwordStrength(): string {
    const value = this.form.get('password')?.value || '';

    let score = 0;

    if (value.length >= 8) score++;
    if (/[a-z]/.test(value)) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[\W_]/.test(value)) score++;

    if (score <= 2) return 'slabé';
    if (score <= 4) return 'střední';
    return 'silné';
  }



  submit() {
    if (this.form.invalid || !this.token) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    this.api.post('/api/reset-password', {
      token: this.token,
      password: this.form.value.password
    }).subscribe({
      next: () => {
        this.loading = false;
        this.message = this.GLOBAL.FORGOT_PASSWORD.PASSWORD_CHANGED;
        setTimeout(() => {
          this.router.navigate(['/password-reseted']);
        }, 500);
      },
      error: (err) => {
        this.loading = false;
        if(err.status === 500) {
          this.error.set(GLOBAL.ERRORS.ERROR_EXPIRED_TOKEN);
        }
      }
    });
  }

  get passwordValue(): string {
    return this.form.get('password')?.value || '';
  }

  hasLower() {
    return /[a-z]/.test(this.passwordValue);
  }

  hasUpper() {
    return /[A-Z]/.test(this.passwordValue);
  }

  hasNumber() {
    return /\d/.test(this.passwordValue);
  }

  hasSpecial() {
    return /[\W_]/.test(this.passwordValue);
  }

}
