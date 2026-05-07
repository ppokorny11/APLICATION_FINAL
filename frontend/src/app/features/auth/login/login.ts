import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { GLOBAL } from '../../../constants/global';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: '../css/login.css',
})
export class Login {

  readonly GLOBAL = GLOBAL;
  year = new Date().getFullYear();
  YEAR = signal(this.year);

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  loading = false;
  error = '';

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  onLogin() {
    this.error = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const { email, password } = this.loginForm.value;

    this.auth.login(email!, password!).subscribe({
      next: (res: any) => {
        this.loading = false;

        if (res.forcePasswordChange) {
          this.router.navigate(['/reset-password']);
          return;
        }

        this.auth.handleLogin(res);
        
        this.router.navigate(['']);
      },
      error: (err) => {
        this.loading = false;

        console.log(err); // 🔥 debug

        if (err.status === 500) {
          this.error = 'Chyba serveru (špatné přihlašovací údaje)';
        } else if (err.status === 400) {
          this.error = this.GLOBAL.ERRORS.ERROR_CREDITALS;
        } else {
          this.error =
            err.error?.error ||
            err.message ||
            this.GLOBAL.ERRORS.ERROR_WRONG;
        }
      }
    });
  }

  forgotPassword() {
    return this.router.navigate(['/forgot-password']);
  }
}
