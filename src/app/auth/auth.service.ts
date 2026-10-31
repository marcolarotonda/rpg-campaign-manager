import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = environment.authApiUrl;
  private accessToken = signal<string | null>(null);

  isAuthenticated = computed(() => !!this.accessToken());
  private roles = computed(() => readRoles(this.accessToken()));

  getAccessToken() {
    return this.accessToken();
  }

  hasRole(role: string): boolean {
    return this.roles().includes(role);
  }

  setAccessToken(token: string | null) {
    this.accessToken.set(token);
  }

  refresh(): Observable<{ accessToken: string }> {
    return this.http
      .post<{ accessToken: string }>(`${this.apiUrl}/refresh`, {}, { withCredentials: true })
      .pipe(tap((res) => this.setAccessToken(res.accessToken)));
  }

  logout(): Observable<void> {
    return this.http
      .patch<void>(`${this.apiUrl}/logout`, {}, { withCredentials: true })
      .pipe(tap(() => this.setAccessToken(null)));
  }
}

/** Reads the `roles` claim without verifying the signature: only used to adapt the UI. */
function readRoles(token: string | null): string[] {
  const payload = token?.split('.')[1];
  if (!payload) return [];

  try {
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    const roles: unknown = JSON.parse(json).roles;
    return Array.isArray(roles) ? roles : [];
  } catch {
    return [];
  }
}
