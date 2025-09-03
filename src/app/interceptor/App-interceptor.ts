import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize, catchError, tap } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { LoadingService } from '../services/loading-service';
import { SnackbarService } from '../services/snackbar-service';

export const AppInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);
  const snackbarService = inject(SnackbarService);

  loadingService.show();

  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        snackbarService.show('Request successful!');
      }
    }),
    catchError((error) => {
      snackbarService.show('Something went wrong!');
      return throwError(() => error);
    }),
    finalize(() => {
      loadingService.hide();
    })
  );
};
