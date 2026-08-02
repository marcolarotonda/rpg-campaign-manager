import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ResetPasswordBody } from './reset-password.types';

@Injectable({ providedIn: 'root' })
export class ResetPasswordService {
  private apiUrl = environment.authApiUrl;
  private http = inject(HttpClient);

  resetPassword(body: ResetPasswordBody) {
    return this.http.post(`${this.apiUrl}/reset-password`, body, {
      observe: 'response',
    });
  }

  getMessage(status: number) {
    switch (status) {
      case 200:
        return 'Reset della password completato!';
      case 400:
        return 'La richiesta non è valida. Verifica che il link ricevuto sia corretto e riprova.';
      case 404:
        return 'Il link per il reset della password non è valido o non è più utilizzabile. Richiedi un nuovo link.';
      default:
        return 'Si è verificato un errore imprevisto.';
    }
  }
}
