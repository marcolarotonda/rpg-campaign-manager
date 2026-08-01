import { Routes } from '@angular/router';

export const gameRoutes: Routes = [
  {
    path: 'sheet',
    loadComponent: () => import('./sheet/sheet').then((m) => m.Sheet),
  },
];
