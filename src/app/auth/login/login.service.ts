import { HttpClient, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { LoginBody } from './login.types';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LoginService {
  private apiUrl = environment.authApiUrl;
  private http = inject(HttpClient);

  login(body: LoginBody): Observable<HttpResponse<{ accessToken: string }>> {
    return this.http.post<{ accessToken: string }>(`${this.apiUrl}/login`, body, {
      observe: 'response',
      withCredentials: true,
    });
  }

  getMessage(status: number) {
    switch (status) {
      case 200:
        return 'ok';
      case 401:
        return 'invalid credentials';
      default:
        return 'errore generico';
    }
  }
}
