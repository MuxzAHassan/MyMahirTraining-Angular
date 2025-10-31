import { CanActivateFn } from '@angular/router';
import { DataService } from '../services/data.service';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const dataService = inject(DataService);
  const router = inject(Router);

  let token: string = dataService.getLocalStorage('token');

  if(token){
    return true;
  } else {
    router.navigate(['login']);
    return false;
  }
};
