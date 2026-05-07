import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private tokenKey = 'auth_token';
  private userKey = 'auth_user';
  private permissionsKey = 'auth_permissions';

  private lastActivityKey = 'last_activity';

  // set items
  user = signal<any>(null);
  permissions = signal<string[]>([]);

  constructor(private api: ApiService) {
    this.startInactivityWatcher();

    // user and permission
    const user = localStorage.getItem(this.userKey);
    const permission = localStorage.getItem(this.permissionsKey);

    if (user) {
      this.user.set(JSON.parse(user));
    }

    if (permission) {
      this.permissions.set(JSON.parse(permission));
    }

  }

  login(email: string, password: string) {
    return this.api.post('/api/login', { email, password });
  }

  handleLogin(response: any) {
    localStorage.setItem(this.tokenKey, response.token);
    localStorage.setItem(this.userKey, JSON.stringify(response.user));
    localStorage.setItem(this.permissionsKey, JSON.stringify(response.permissions));

    this.updateActivity();
  }

  logout() {
    localStorage.clear();
    window.location.href = '/login';
  }

  logoutRequest() {
    return this.api.post('/api/logout', {});
  }

  clearSession() {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    localStorage.removeItem('auth_permissions');
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getPermissions(): string[] {
    return JSON.parse(localStorage.getItem(this.permissionsKey) || '[]');
  }

  hasPermission(permission: string): boolean {
    return this.getPermissions().includes(permission);
  }

  updateActivity() {
    localStorage.setItem(this.lastActivityKey, Date.now().toString());
  }

  private startInactivityWatcher() {
    const events = ['click', 'mousemove', 'keydown'];

    events.forEach(event =>
      window.addEventListener(event, () => this.updateActivity())
    );

    setInterval(() => {
      const last = Number(localStorage.getItem(this.lastActivityKey));
      const now = Date.now();

      const diff = now - last;

      // 30 minut
      if (diff > 30 * 60 * 1000) {
        this.logout();
      }
    }, 60000);
  }

}
