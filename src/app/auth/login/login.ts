import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LoginForm } from './login.types';
import { LoginService } from './login.service';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../auth.service';
import { AuthCard } from '../auth-card/auth-card';
import { FormField } from '../form-field/form-field';
import { StatusAlert } from '../status-alert/status-alert';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, AuthCard, FormField, StatusAlert],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private loginService = inject(LoginService);
  private authService = inject(AuthService);

  private router = inject(Router);

  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  loginForm = new FormGroup<LoginForm>({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(8)],
    }),
  });

  onSubmit() {
    if (this.loginForm.invalid) {
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const body = {
      email: this.loginForm.controls.email.value!,
      password: this.loginForm.controls.password.value!,
    };

    this.loginService.login(body).subscribe({
      next: (res) => {
        this.authService.setAccessToken(res.body!.accessToken);
        // userGuard loads the game user, or sends a new one to the welcome page
        this.router.navigate(['/game/sheet']);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set(this.getErrorMessage(err));
      },
    });
  }

  private getErrorMessage(err: HttpErrorResponse): string {
    if (err.status === 401) {
      return 'Email o password non corretti.';
    }
    if (err.status === 0) {
      return 'Impossibile contattare il server. Controlla la connessione.';
    }
    return 'Si è verificato un errore. Riprova più tardi.';
  }
}
