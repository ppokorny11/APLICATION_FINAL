import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from '../../constants/api';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private http = inject(HttpClient);

  // 🔥 nastav podle backendu
  //private baseUrl = API.BACKEND_URL.LOCAL;
  private baseUrl = API.BACKEND_URL.PUBLIC;

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');

    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }
  /*
  get<T = any>(url: string, options?: { params?: any }): Observable<T> {
    return this.http.get<T>(this.baseUrl + url, {
      params: options?.params
    });
  }
  */

  get<T = any>(url: string, options?: { params?: any }): Observable<T> {
    let params = new HttpParams();

    if (options?.params) {
      Object.keys(options.params).forEach(key => {
        params = params.set(key, options.params[key]);
      });
    }

    return this.http.get<T>(this.baseUrl + url, { params });
  }

  post<T = any>(url: string, body: any): Observable<T> {
    return this.http.post<T>(this.baseUrl + url, body);
  }

  patch<T = any>(url: string, body: any = {}): Observable<T> {
    return this.http.patch<T>(this.baseUrl + url, body);
  }

  delete<T = any>(url: string) {
    return this.http.delete<T>(this.baseUrl + url);
  }

  put<T = any>(url: string, body: any) {
    return this.http.put<T>(this.baseUrl + url, body, {
      observe: 'body' // 🔥
    });
  }

  // 🔥 SPECIFICKÉ ENDPOINTY

  getOnlineUsers() {
    return this.get('/api/online-users');
  }

  getAuthLogs() {
    return this.get('/api/auth-logs');
  }

  getMe() {
    return this.get('/api/me');
  }
}