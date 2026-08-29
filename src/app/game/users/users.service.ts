import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { User } from './users.types';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private apiUrl = environment.beApiUrl;
  private http = inject(HttpClient);

  getUser(): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/users`);
  }

  createUser(): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/users`, {});
  }

  /** Ensures the logged in user is registered on this RPG's backend, creating it on first access. */
  ensureUser(): Observable<User> {
    return this.getUser().pipe(
      catchError((err: HttpErrorResponse) => {
        if (err.status === 404) {
          return this.createUser();
        }
        return throwError(() => err);
      }),
    );
  }
}
