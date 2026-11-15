import { Routes } from '@angular/router';
import { NotFound } from './not-found/not-found';
import { Home } from './home/home';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: '', loadChildren: () => import('./auth/auth.routes').then((m) => m.authRoutes) },
  {
    path: '',
    canActivateChild: [authGuard],
    children: [
      { path: 'game', loadChildren: () => import('./game/game.routes').then((m) => m.gameRoutes) },
      { path: '**', component: NotFound, title: 'Pagina non trovata' },
    ],
  },
];
