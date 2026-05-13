import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true; // Allow route activation
  } else {
    // Redirect to the login page and potentially add a return URL query parameter
    return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
  }


};
