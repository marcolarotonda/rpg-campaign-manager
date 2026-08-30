import { Component, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  ValidatorFn,
  AbstractControl,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SignupForm, SignupStatus } from './signup.types';
import { SignupService } from './signup.service';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthCard } from '../auth-card/auth-card';
import { FormField } from '../form-field/form-field';
import { StatusAlert } from '../status-alert/status-alert';

const passwordMatches: ValidatorFn = (control: AbstractControl) => {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');
  return password && confirmPassword && password.value === confirmPassword.value
    ? null
    : { passwordNotMatches: true };
};

@Component({
  selector: 'app-signup',
  imports: [RouterLink, ReactiveFormsModule, AuthCard, FormField, StatusAlert],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private signupService = inject(SignupService);
  submitStatus = signal<SignupStatus>('idle');
  signupMessage = signal<string>('');
  signupForm = new FormGroup<SignupForm>(
    {
      email: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),
      password: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(8)],
      }),
      confirmPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(8)],
      }),
    },
    {
      validators: passwordMatches,
    },
  );

  passwordMismatch() {
    const mismatch = this.signupForm.hasError('passwordNotMatches');
    return mismatch && this.signupForm.touched && this.signupForm.dirty;
  }

  onSubmit() {
    if (this.signupForm.invalid) {
      return;
    }

    const body = {
      email: this.signupForm.controls.email.value!,
      password: this.signupForm.controls.password.value!,
    };
    this.signupService.signup(body).subscribe({
      next: (response) => {
        this.submitStatus.set('success');
        this.signupMessage.set(this.signupService.getMessage(response.status));
      },
      error: (err: HttpErrorResponse) => {
        this.submitStatus.set('error');
        this.signupMessage.set(this.signupService.getMessage(err.status));
      },
    });
  }
}
