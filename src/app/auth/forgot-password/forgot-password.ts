import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ForgotPasswordService } from './forgot-password.service';
import { ForgotPasswordForm, ForgotPasswordStatus } from './forgot-password.types';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword {
  private forgotPasswordService = inject(ForgotPasswordService);
  submitStatus = signal<ForgotPasswordStatus>('not-sent');
  message = signal<string>('');

  forgotPasswordForm = new FormGroup<ForgotPasswordForm>({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
  });

  isInvalid() {
    const control = this.forgotPasswordForm.controls['email'];
    return control.invalid && control.dirty && control.touched;
  }

  onSubmit() {
    if (this.forgotPasswordForm.invalid) {
      return;
    }

    const body = {
      email: this.forgotPasswordForm.controls.email.value!,
    };

    this.forgotPasswordService.forgotPassword(body).subscribe({
      next: (response) => {
        this.submitStatus.set('success');
        this.message.set(this.forgotPasswordService.getMessage(response.status));
      },
      error: (err: HttpErrorResponse) => {
        this.submitStatus.set('error');
        this.message.set(this.forgotPasswordService.getMessage(err.status));
      },
    });
  }
}
