import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { UsersService } from './users.service';

/**
 * Ensures the current user's data (including roles) is loaded before entering the game section.
 * The auth user is shared by all games, so an already authenticated user may still be missing
 * on this game's backend: in that case they first choose their role on the welcome page.
 */
export const userGuard: CanActivateFn = () => {
  const usersService = inject(UsersService);
  const router = inject(Router);

  if (usersService.currentUser()) {
    return true;
  }

  return usersService.loadUser().pipe(
    map((user) => (user ? true : router.createUrlTree(['/game/welcome']))),
    // not /login: an authenticated user is sent back here from there, looping
    catchError(() => of(router.createUrlTree(['/home']))),
  );
};

/** The welcome page is only for users not registered on this game yet. */
export const welcomeGuard: CanActivateFn = () => {
  const usersService = inject(UsersService);
  const router = inject(Router);
  // sheetGuard sends masters on to the initiative
  const home = router.createUrlTree(['/game/sheet']);

  if (usersService.currentUser()) {
    return home;
  }

  return usersService.loadUser().pipe(
    map((user) => (user ? home : true)),
    catchError(() => of(router.createUrlTree(['/home']))),
  );
};
