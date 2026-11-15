import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { Router, TitleStrategy, provideRouter } from '@angular/router';
import { gameConfig } from '@game/game.config';
import { AppTitleStrategy } from './app-title-strategy';

@Component({ template: '' })
class Empty {}

describe('AppTitleStrategy', () => {
  let router: Router;
  let title: Title;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'login', component: Empty, title: 'Login' },
          { path: 'home', component: Empty },
        ]),
        { provide: TitleStrategy, useClass: AppTitleStrategy },
      ],
    });
    router = TestBed.inject(Router);
    title = TestBed.inject(Title);
  });

  it('uses the route title', async () => {
    await router.navigateByUrl('/login');
    expect(title.getTitle()).toBe('Login');
  });

  it('falls back to the game title on a route without title', async () => {
    await router.navigateByUrl('/login');
    await router.navigateByUrl('/home');
    expect(title.getTitle()).toBe(gameConfig.title);
  });
});
