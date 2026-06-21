import { Routes } from '@angular/router';
import { NotFound } from './not-found/not-found';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: '', loadChildren: () => import('./auth/auth.routes').then((m) => m.authRoutes) },
  { path: '**', component: NotFound, title: 'Not Found' },
];
