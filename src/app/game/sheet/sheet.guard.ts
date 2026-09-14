import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UsersService } from '@game/users/users.service';

/** Only users with the 'player' role can access the character sheet. */
export const sheetGuard: CanActivateFn = () => {
  const usersService = inject(UsersService);
  const router = inject(Router);

  return usersService.hasRole('player') || router.createUrlTree(['/game/initiative']);
};
