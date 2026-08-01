import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LoginForm } from './login.types';
import { LoginService } from './login.service';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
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

  isInvalid(formName: keyof LoginForm) {
    const control = this.loginForm.controls[formName];
    return control.invalid && control.dirty && control.touched;
  }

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
        this.isLoading.set(false);
        this.authService.setAccessToken(res.body!.accessToken);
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
