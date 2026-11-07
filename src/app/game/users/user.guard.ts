import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { UsersService } from './users.service';

/**
 * Ensures the current user's data (including roles) is loaded before entering the game section.
 * The auth user is shared by all games, so an already authenticated user may still be missing
 * on this game's backend: it is registered here, not only on login.
 */
export const userGuard: CanActivateFn = () => {
  const usersService = inject(UsersService);
  const router = inject(Router);

  if (usersService.currentUser()) {
    return true;
  }

  return usersService.ensureUser().pipe(
    map(() => true),
    // not /login: an authenticated user is sent back here from there, looping
    catchError(() => of(router.createUrlTree(['/home']))),
  );
};
