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
    this.loadStoredAuth();

  }

  // -----------------------------------------
  // LOAD AUTH FROM STORAGE
  // -----------------------------------------

  private loadStoredAuth(): void {

    const storedUser = localStorage.getItem(this.userKey);

    const storedPermissions = localStorage.getItem(this.permissionsKey);

    if (storedUser) {

      this.user.set(JSON.parse(storedUser));
    }

    if (storedPermissions) {

      this.permissions.set(JSON.parse(storedPermissions));
    }
  }

  // LOGIN
  login(email: string, password: string) {
    return this.api.post('/api/login', { email, password });
  }

  handleLogin(response: any) {
    localStorage.setItem(this.tokenKey, response.token);
    localStorage.setItem(this.userKey, JSON.stringify(response.user));
    localStorage.setItem(this.permissionsKey, JSON.stringify(response.permissions));

    // user and permission sets
    this.user.set(response.user);
    this.permissions.set(response.permissions);

    this.updateActivity();
  }

  // LOGOUT
  logout() {
    localStorage.clear();
    // RESET SIGNALS
    this.user.set(null);
    this.permissions.set([]);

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
