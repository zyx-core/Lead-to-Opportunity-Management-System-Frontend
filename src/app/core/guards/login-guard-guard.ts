import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const loginGuardGuard: CanActivateFn = () => {

  const authService = inject(AuthService);
  const router = inject(Router);
  
   if (authService.isLoggedIn()) {
    
        console.log("cookie present");
    
    const targetRoute = authService.getDashboardRoute();
    console.log(targetRoute);
    router.navigate([targetRoute]); 
    return false;
  }

  return true;
};
