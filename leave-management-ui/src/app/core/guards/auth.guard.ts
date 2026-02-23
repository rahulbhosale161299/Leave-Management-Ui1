import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard = (route: any, state: any) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    const requiredRoles = route.data?.['roles'] as Array<string> | undefined;
    const currentUser = authService.getCurrentUser();
    console.log('Auth Guard - Required roles:', requiredRoles);
    console.log('Auth Guard - Current user:', currentUser);
    
    if (!currentUser) {
      console.log('No user data available yet');
      return false;
    }
    
    if (requiredRoles && requiredRoles.length > 0) {
      const hasRequiredRole = requiredRoles.some(role => {
        const hasRole = authService.hasRole(role);
        console.log(`Checking role '${role}':`, hasRole);
        return hasRole;
      });
      
      if (!hasRequiredRole) {
        console.log('Access denied - redirecting to unauthorized');
        router.navigate(['/unauthorized']);
        return false;
      }
    }
    console.log('Access granted');
    return true;
  }

  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};