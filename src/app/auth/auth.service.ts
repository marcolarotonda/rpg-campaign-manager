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
  private claims = computed(() => readClaims(this.accessToken()));
  private roles = computed(() => {
    const roles = this.claims()?.['roles'];
    return Array.isArray(roles) ? (roles as string[]) : [];
  });
  /** Id of the logged in user (the `userId` claim), shared by all games' backends. */
  readonly userId = computed(() => {
    const userId = this.claims()?.['userId'];
    return typeof userId === 'string' ? userId : null;
  });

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

/** Reads the token claims without verifying the signature: only used to adapt the UI. */
function readClaims(token: string | null): Record<string, unknown> | null {
  const payload = token?.split('.')[1];
  if (!payload) return null;

  try {
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    const claims: unknown = JSON.parse(json);
    return claims && typeof claims === 'object' ? (claims as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}
