import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { SignupBody } from './signup.types';

@Injectable({ providedIn: 'root' })
export class SignupService {
  private apiUrl = environment.authApiUrl;
  private http = inject(HttpClient);
  signup(body: SignupBody) {
    return this.http.post(`${this.apiUrl}/signup`, body, {
      observe: 'response',
    });
  }
  getMessage(status: number): string {
    switch (status) {
      case 201:
        return "Registrazione completata! Controlla la tua email e clicca sul link di verifica per attivare l'account.";
      case 400:
        return 'Alcuni dati inseriti non sono validi. Controlla i campi e riprova.';
      case 409:
        return "Questa email è già associata a un account. Prova ad accedere o usa un'altra email.";
      default:
        return 'Si è verificato un errore imprevisto.';
    }
  }
}
