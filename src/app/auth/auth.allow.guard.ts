import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { inject } from '@angular/core';
import { catchError, map, of } from 'rxjs';

export const allowGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return router.createUrlTree(['/game/sheet']);
  }

  return authService.refresh().pipe(
    map(() => router.createUrlTree(['/game/sheet'])),
    catchError(() => of(true)),
  );
};
