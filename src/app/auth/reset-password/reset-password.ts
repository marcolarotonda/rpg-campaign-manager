import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ResetPasswordService } from './reset-password.service';
import { ResetPasswordForm, ResetPasswordStatus } from './reset-password.types';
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
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule, RouterLink, AuthCard, FormField, StatusAlert],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css',
})
export class ResetPassword {
  private resetPasswordService = inject(ResetPasswordService);
  private route = inject(ActivatedRoute);
  private token = signal<string>('');
  status = signal<ResetPasswordStatus>('not-sent');
  message = signal<string>('');
  resetPasswordForm = new FormGroup<ResetPasswordForm>(
    {
      password: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(8)],
      }),
      confirmPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(8)],
      }),
    },
    { validators: passwordMatches },
  );

  constructor() {
    const token = this.route.snapshot.queryParamMap.get('token');
    if (!token) {
      this.status.set('error');
      this.message.set("Token non presente nell'url della richiesta");
      return;
    }
    this.token.set(token);
  }

  passwordMismatch() {
    const mismatch = this.resetPasswordForm.hasError('passwordNotMatches');
    return mismatch && this.resetPasswordForm.touched && this.resetPasswordForm.dirty;
  }

  onSubmit() {
    if (this.resetPasswordForm.invalid) {
      return;
    }

    const body = {
      token: this.token(),
      password: this.resetPasswordForm.controls.password.value!,
    };

    this.resetPasswordService.resetPassword(body).subscribe({
      next: (response) => {
        this.status.set('success');
        this.message.set(this.resetPasswordService.getMessage(response.status));
      },
      error: (err: HttpErrorResponse) => {
        this.status.set('error');
        this.message.set(this.resetPasswordService.getMessage(err.status));
      },
    });
  }
}
