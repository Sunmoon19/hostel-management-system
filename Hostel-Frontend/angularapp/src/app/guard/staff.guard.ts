import { Injectable } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class staffGuard {
  constructor(private router: Router) {}

  canActivate(): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      return this.router.createUrlTree(['/login']);
    }
    
    const user = JSON.parse(userStr);
    if (user.role === 'Warden') {
      return true;
    }
    
    // Redirect to appropriate dashboard based on role
    if (user.role === 'Admin') {
      return this.router.createUrlTree(['/admin']);
    }
    return this.router.createUrlTree(['/user']);
  }
}