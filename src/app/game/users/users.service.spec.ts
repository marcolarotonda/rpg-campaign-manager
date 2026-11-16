import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AuthService } from '../../auth/auth.service';
import { fakeToken } from '../../auth/testing/fake-token';
import { UsersService } from './users.service';

const url = `${environment.beApiUrl}/users`;
const user = { id: 1, userId: 'u1', roles: ['player'] };

describe('UsersService', () => {
  let service: UsersService;
  let http: HttpTestingController;
  let auth: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(UsersService);
    http = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthService);
    auth.setAccessToken(fakeToken({ userId: 'u1', roles: [] }));
  });

  afterEach(() => http.verify());

  describe('loadUser', () => {
    it('emits the user and stores it', async () => {
      const result = firstValueFrom(service.loadUser());
      http.expectOne(url).flush(user);

      expect(await result).toEqual(user);
      expect(service.currentUser()).toEqual(user);
    });

    it('emits null when the user is not registered on this game', async () => {
      const result = firstValueFrom(service.loadUser());
      http.expectOne(url).flush({ message: 'not found' }, { status: 404, statusText: 'Not Found' });

      expect(await result).toBeNull();
      expect(service.currentUser()).toBeNull();
    });

    it('fails on other errors', async () => {
      const result = firstValueFrom(service.loadUser());
      http.expectOne(url).flush(null, { status: 500, statusText: 'Server Error' });

      await expect(result).rejects.toMatchObject({ status: 500 });
    });
  });

  describe('register', () => {
    it('creates the user with the chosen role, then loads it', async () => {
      const result = firstValueFrom(service.register('master'));

      const post = http.expectOne({ method: 'POST', url });
      expect(post.request.body).toEqual({ role: 'master' });
      post.flush({ message: 'created' });
      http.expectOne({ method: 'GET', url }).flush({ ...user, roles: ['master'] });

      expect((await result).roles).toEqual(['master']);
      expect(service.hasRole('master')).toBe(true);
    });
  });

  describe('currentUser', () => {
    beforeEach(async () => {
      const result = firstValueFrom(service.loadUser());
      http.expectOne(url).flush(user);
      await result;
    });

    it('keeps the user when the token is refreshed for the same account', () => {
      auth.setAccessToken(fakeToken({ userId: 'u1', roles: ['admin'] }));

      expect(service.currentUser()).toEqual(user);
      expect(service.hasRole('player')).toBe(true);
    });

    it('drops the user after logging in with another account', () => {
      auth.setAccessToken(fakeToken({ userId: 'u2', roles: [] }));

      expect(service.currentUser()).toBeNull();
      expect(service.hasRole('player')).toBe(false);
    });

    it('drops the user after logging out', () => {
      auth.setAccessToken(null);

      expect(service.currentUser()).toBeNull();
    });
  });
});
