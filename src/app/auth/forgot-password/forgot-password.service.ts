import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ForgotPasswordBody } from './forgot-password.types';

@Injectable({ providedIn: 'root' })
export class ForgotPasswordService {
  private apiUrl = environment.authApiUrl;
  private http = inject(HttpClient);
  forgotPassword(body: ForgotPasswordBody) {
    return this.http.post(`${this.apiUrl}/forgot-password`, body, {
      observe: 'response',
    });
  }
  getMessage(status: number) {
    switch (status) {
      case 200:
        return "È stato inviato un link per il reset della password all'indirizzo email designato.";
      case 400:
        return 'Alcuni dati inseriti non sono validi. Controlla i campi e riprova.';
      default:
        return 'Si è verificato un errore imprevisto.';
    }
  }
}
