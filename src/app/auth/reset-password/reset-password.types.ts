import { FormControl } from '@angular/forms';

export type ResetPasswordForm = {
  password: FormControl<string | null>;
  confirmPassword: FormControl<string | null>;
};
export type ResetPasswordBody = {
  token: string;
  password: string;
};

export type ResetPasswordStatus = 'loading' | 'error' | 'success' | 'not-sent';
