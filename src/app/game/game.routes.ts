import { Routes } from '@angular/router';

export const gameRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./game-layout/game-layout').then((m) => m.GameLayout),
    children: [
      {
        path: 'sheet',
        loadComponent: () => import('./sheet/sheet').then((m) => m.Sheet),
      },
      {
        path: 'initiative',
        loadComponent: () => import('./initiative/initiative').then((m) => m.Initiative),
      },
    ],
  },
];
