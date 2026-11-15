import { Routes } from '@angular/router';
import { userGuard } from './users/user.guard';
import { sheetGuard } from './sheet/sheet.guard';

export const gameRoutes: Routes = [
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
