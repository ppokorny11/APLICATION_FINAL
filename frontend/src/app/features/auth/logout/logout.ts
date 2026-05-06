import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';
import { GLOBAL } from '../../../constants/global';

@Component({
  selector: 'app-logout',
  imports: [],
  templateUrl: './logout.html',
  styleUrl: '../css/login.css',
})

export class Logout {
  readonly GLOBAL = GLOBAL;
  year = new Date().getFullYear();
  YEAR = signal(this.year);

  private auth = inject(AuthService);
  private router = inject(Router);

  message = this.GLOBAL.LOGOUT.MESSAGE_PROCES;

  ngOnInit(): void {
    this.auth.logoutRequest().subscribe({
      next: () => this.finishLogout(),
      error: () => this.finishLogout()
    });
  }

  private finishLogout() {
    this.auth.clearSession();

    this.message = this.GLOBAL.LOGOUT.MESSAGE_LOGOUT;

    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 3000);
  }
}
