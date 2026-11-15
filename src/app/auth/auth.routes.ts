import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { VerifyEmail } from './verify-email/verify-email';
import { ForgotPassword } from './forgot-password/forgot-password';
import { ResetPassword } from './reset-password/reset-password';
import { allowGuard } from './auth.allow.guard';

export const authRoutes: Routes = [
  {
    path: '',
    canActivateChild: [allowGuard],
    children: [
      { path: 'login', component: Login, title: 'Login' },
      { path: 'signup', component: Signup, title: 'Crea account' },
    ],
  },
  { path: 'forgot-password', component: ForgotPassword, title: 'Password dimenticata' },
  { path: 'verify-email', component: VerifyEmail, title: 'Verifica email' },
  { path: 'reset-password', component: ResetPassword, title: 'Reimposta password' },
];
