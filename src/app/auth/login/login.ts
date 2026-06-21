import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LoginForm } from './login.types';
import { LoginService } from './login.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private loginService = inject(LoginService);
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

    const body = {
      email: this.loginForm.controls.email.value!,
      password: this.loginForm.controls.password.value!,
    };
    this.loginService.login(body).subscribe({
      next: () => {},
      error: () => {},
    });
  }
}
