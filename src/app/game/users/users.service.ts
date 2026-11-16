import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { catchError, Observable, of, switchMap, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AuthService } from '../../auth/auth.service';
import { GameRole, User } from './users.types';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private apiUrl = environment.beApiUrl;
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  private user = signal<User | null>(null);
  /**
   * The loaded game user, only while it belongs to the logged in auth user: after logging in
   * with another account (same tab, no reload) the cached one is stale and must be reloaded.
   * Compared by id, not by token, so the periodic token refresh keeps the cache.
   */
  readonly currentUser = computed(() => {
    const user = this.user();
    return user && user.userId === this.authService.userId() ? user : null;
  });

  getUser(): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/users`).pipe(tap((user) => this.user.set(user)));
  }

  /**
   * Loads the logged in user from this RPG's backend. Emits null when the user is not
   * registered on it yet: the auth user is shared by all games, the game user is not.
   */
  loadUser(): Observable<User | null> {
    return this.getUser().pipe(
      catchError((err: HttpErrorResponse) =>
        err.status === 404 ? of(null) : throwError(() => err),
      ),
    );
  }

  /** Registers the logged in user on this RPG's backend with the chosen role, then loads it. */
  register(role: GameRole): Observable<User> {
    return this.http
      .post<{ message: string }>(`${this.apiUrl}/users`, { role })
      .pipe(switchMap(() => this.getUser()));
  }

  hasRole(role: string): boolean {
    return this.currentUser()?.roles.includes(role) ?? false;
  }
}
