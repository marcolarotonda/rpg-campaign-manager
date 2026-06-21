import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { VerifyEmail } from './verify-email/verify-email';
import { ForgotPassword } from './forgot-password/forgot-password';
import { ResetPassword } from './reset-password/reset-password';

export const authRoutes: Routes = [
  { path: 'login', component: Login, title: 'Login' },
  { path: 'signup', component: Signup, title: 'Signup' },
  { path: 'verify-email', component: VerifyEmail, title: 'Verify Email' },
  { path: 'forgot-password', component: ForgotPassword, title: 'Forgot Password?' },
  { path: 'reset-password', component: ResetPassword, title: 'ResetPassword' },
];
