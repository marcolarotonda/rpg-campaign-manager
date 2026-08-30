import { Component, inject, signal } from '@angular/core';
import { VerifyEmailStatus } from './verify-email.types';
import { VerifyEmailService } from './verify-email.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthCard } from '../auth-card/auth-card';

@Component({
  selector: 'app-verify-email',
  imports: [RouterLink, AuthCard],
  templateUrl: './verify-email.html',
  styleUrl: './verify-email.css',
})
export class VerifyEmail {
  status = signal<VerifyEmailStatus>('loading');
  message = signal<string>('Stiamo verificano il tuo indirizzo email...');
  verifyEmailService = inject(VerifyEmailService);
  private route = inject(ActivatedRoute);

  constructor() {
    const token = this.route.snapshot.queryParamMap.get('token');
    if (!token) {
      this.status.set('error');
      this.message.set("Token non presente nell'url della richiesta");
      return;
    }
    this.verifyEmailService.verifyEmail({ token }).subscribe({
      next: (response) => {
        this.status.set('success');
        this.message.set(this.verifyEmailService.getMessage(response.status));
      },
      error: (err: HttpErrorResponse) => {
        this.status.set('error');
        this.message.set(this.verifyEmailService.getMessage(err.status));
      },
    });
  }
}
