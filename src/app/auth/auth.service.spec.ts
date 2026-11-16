import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { fakeToken } from './testing/fake-token';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AuthService);
  });

  it('reads userId and roles from the access token', () => {
    service.setAccessToken(fakeToken({ userId: 'u1', roles: ['admin'] }));

    expect(service.userId()).toBe('u1');
    expect(service.hasRole('admin')).toBe(true);
    expect(service.hasRole('user')).toBe(false);
  });

  it('follows the token when it changes', () => {
    service.setAccessToken(fakeToken({ userId: 'u1', roles: [] }));
    service.setAccessToken(fakeToken({ userId: 'u2', roles: [] }));

    expect(service.userId()).toBe('u2');
  });

  it('has no user and no roles without a token', () => {
    expect(service.userId()).toBeNull();
    expect(service.hasRole('admin')).toBe(false);
  });

  it('has no user and no roles with a malformed token', () => {
    service.setAccessToken('not-a-jwt');

    expect(service.userId()).toBeNull();
    expect(service.hasRole('admin')).toBe(false);
  });
});
