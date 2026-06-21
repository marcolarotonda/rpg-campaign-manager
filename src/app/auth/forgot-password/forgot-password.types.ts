import { FormControl } from '@angular/forms';

export type ForgotPasswordForm = {
  email: FormControl<string | null>;
};

export type ForgotPasswordBody = {
  email: string;
};

export type ForgotPasswordStatus = 'loading' | 'success' | 'error' | 'not-sent';
