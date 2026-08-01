import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { catchError, switchMap, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const isAuthUrl = req.url.includes('/auth/');
  const token = authService.getAccessToken();
  const authReq =
    token && !isAuthUrl ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(authReq).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401 && !isAuthUrl) {
        return authService.refresh().pipe(
          switchMap((res) => {
            const retriedReq = req.clone({
              setHeaders: { Authorization: `Bearer ${res.accessToken}` },
            });
            return next(retriedReq);
          }),
          catchError((refreshError) => {
            authService.setAccessToken(null);
            return throwError(() => refreshError);
          }),
        );
      }
      return throwError(() => err);
    }),
  );
};
