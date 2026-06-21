import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { LoginBody } from './login.types';

@Injectable({ providedIn: 'root' })
export class LoginService {
  private apiUrl = environment.apiUrl;
  private http = inject(HttpClient);
  login(body: LoginBody) {
    return this.http.post(`${this.apiUrl}/login`, body, {
      observe: 'response',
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
