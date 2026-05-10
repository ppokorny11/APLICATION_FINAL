import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { GLOBAL } from '../../../constants/global';
import { ApiService } from '../../../core/services/api.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-password',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './user-password.html',
  styleUrl: '../../../features/auth/css/login.css',
})

export class UserPassword {

  readonly GLOBAL = GLOBAL;
  
  id!: number;

  private fb = inject(FormBuilder);

  constructor(private api: ApiService, private route: ActivatedRoute, private router: Router) { };

  loading = false;
  message = '';
  strangePassword = '';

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
    this.id = Number(this.route.snapshot.paramMap.get('id'));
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
    if (this.form.invalid) return;

    this.loading = true;

    this.api.put(`/api/users/${this.id}`, this.form.value)
      .subscribe({
        next: (res) => {
          alert(this.GLOBAL.PASSWORD.RESET_PASSWORD_MESSAGE_1 + this.GLOBAL.PASSWORD.RESET_PASSWORD_MESSAGE_2);
          this.router.navigate(['']);
        },
        error: (err) => {
          console.error('ERROR', err);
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
