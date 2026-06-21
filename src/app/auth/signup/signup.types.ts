import { FormControl } from '@angular/forms';

export type SignupForm = {
  email: FormControl<string | null>;
  password: FormControl<string | null>;
  confirmPassword: FormControl<string | null>;
};

export type SignupBody = {
  email: string;
  password: string;
};

export type SignupStatus = 'idle' | 'success' | 'error';
