import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
  UrlTree,
  provideRouter,
} from '@angular/router';
import { Observable, firstValueFrom, isObservable, of, throwError } from 'rxjs';
import { userGuard, welcomeGuard } from './user.guard';
import { UsersService } from './users.service';
import { User } from './users.types';

const user: User = { id: 1, userId: 'u1', roles: ['player'] };

function setup(current: User | null, loadUser: Observable<User | null>) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      {
        provide: UsersService,
        useValue: { currentUser: signal(current), loadUser: () => loadUser },
      },
    ],
  });
}

async function run(guard: typeof userGuard): Promise<boolean | string> {
  const result = TestBed.runInInjectionContext(() =>
    guard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
  );
  const value = isObservable(result) ? await firstValueFrom(result) : await result;
  return value instanceof UrlTree ? TestBed.inject(Router).serializeUrl(value) : (value as boolean);
}

describe('userGuard', () => {
  it('lets in a user already loaded', async () => {
    setup(user, of(user));
    expect(await run(userGuard)).toBe(true);
  });

  it('lets in a registered user after loading it', async () => {
    setup(null, of(user));
    expect(await run(userGuard)).toBe(true);
  });

  it('sends a user not registered on this game to the welcome page', async () => {
    setup(null, of(null));
    expect(await run(userGuard)).toBe('/game/welcome');
  });

  it('sends the user home when loading fails', async () => {
    setup(
      null,
      throwError(() => new Error('down')),
    );
    expect(await run(userGuard)).toBe('/home');
  });
});

describe('welcomeGuard', () => {
  it('lets in a user not registered on this game', async () => {
    setup(null, of(null));
    expect(await run(welcomeGuard)).toBe(true);
  });

  it('sends an already loaded user to the game', async () => {
    setup(user, of(user));
    expect(await run(welcomeGuard)).toBe('/game/sheet');
  });

  it('sends a registered user to the game', async () => {
    setup(null, of(user));
    expect(await run(welcomeGuard)).toBe('/game/sheet');
  });

  it('sends the user home when loading fails', async () => {
    setup(
      null,
      throwError(() => new Error('down')),
    );
    expect(await run(welcomeGuard)).toBe('/home');
  });
});
