import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { catchError, Observable, switchMap, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { User } from './users.types';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private apiUrl = environment.beApiUrl;
  private http = inject(HttpClient);

  private user = signal<User | null>(null);
  readonly currentUser = this.user.asReadonly();

  getUser(): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/users`).pipe(tap((user) => this.user.set(user)));
  }

  createUser(): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/users`, {});
  }

  /** Ensures the logged in user is registered on this RPG's backend, creating it on first access. */
  ensureUser(): Observable<User> {
    return this.getUser().pipe(
      catchError((err: HttpErrorResponse) => {
        if (err.status === 404) {
          return this.createUser().pipe(switchMap(() => this.getUser()));
        }
        return throwError(() => err);
      }),
    );
  }

  hasRole(role: string): boolean {
    return this.user()?.roles.includes(role) ?? false;
  }
}
