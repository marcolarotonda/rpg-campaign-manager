import { Routes } from '@angular/router';
import { userGuard, welcomeGuard } from './users/user.guard';
import { sheetGuard } from './sheet/sheet.guard';

export const gameRoutes: Routes = [
  {
    // outside the game layout: userGuard redirects here users not registered on this game
    path: 'welcome',
    loadComponent: () => import('./users/welcome/welcome').then((m) => m.Welcome),
    canActivate: [welcomeGuard],
    title: 'Benvenuto',
  },
  {
    path: '',
    loadComponent: () => import('./game-layout/game-layout').then((m) => m.GameLayout),
    canActivate: [userGuard],
    children: [
      {
        path: 'sheet',
        loadComponent: () => import('./sheet/sheet').then((m) => m.Sheet),
        canActivate: [sheetGuard],
        title: 'Scheda personaggio',
      },
      {
        path: 'initiative',
        loadComponent: () => import('./initiative/initiative').then((m) => m.Initiative),
        title: 'Iniziativa',
      },
      {
        path: 'music',
        loadComponent: () => import('./music/music').then((m) => m.Music),
        title: 'Musica',
      },
    ],
  },
];
