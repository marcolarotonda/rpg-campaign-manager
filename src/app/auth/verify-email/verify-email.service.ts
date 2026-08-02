import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { VerifyEmailBody } from './verify-email.types';

@Injectable({ providedIn: 'root' })
export class VerifyEmailService {
  private apiUrl = environment.authApiUrl;
  private http = inject(HttpClient);
  verifyEmail(body: VerifyEmailBody) {
    return this.http.post(`${this.apiUrl}/verify-email`, body, {
      observe: 'response',
    });
  }
  getMessage(status: number): string {
    switch (status) {
      case 200:
        return 'Email verificata con successo!';
      case 400:
      case 404:
        return 'Il link di verifica non è più valido o è scaduto. Richiedi una nuova email di verifica.';
      default:
        return 'Errore durante la verifica.';
    }
  }
}
