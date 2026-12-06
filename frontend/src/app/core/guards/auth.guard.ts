import { inject } from '@angular/core';
import {
  CanActivateFn,
  Router
} from '@angular/router';

import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn() && authService.getUser()) {
    return true;
  }

  authService.logout();
  return router.createUrlTree(['/login']);
};

export const roleGuard = (
  allowedRoles: string[]
): CanActivateFn => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const user = authService.getUser();

    if (!authService.isLoggedIn() || !user) {
      authService.logout();
      return router.createUrlTree(['/login']);
    }

    if (allowedRoles.includes(user.role)) {
      return true;
    }

    switch (user.role) {
      case 'ADMIN':
        return router.createUrlTree(['/admin/overview']);

      case 'TEACHER':
        return router.createUrlTree(['/teacher/grades']);

      case 'STUDENT':
        return router.createUrlTree(['/student/grades']);

      default:
        authService.logout();
        return router.createUrlTree(['/login']);
    }
  };
};
