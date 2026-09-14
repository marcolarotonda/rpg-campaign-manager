import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { UsersService } from './users.service';

/** Ensures the current user's data (including roles) is loaded before entering the game section. */
export const userGuard: CanActivateFn = () => {
  const usersService = inject(UsersService);
  const router = inject(Router);

  if (usersService.currentUser()) {
    return true;
  }

  return usersService.getUser().pipe(
    map(() => true),
    catchError(() => of(router.createUrlTree(['/login']))),
  );
};
