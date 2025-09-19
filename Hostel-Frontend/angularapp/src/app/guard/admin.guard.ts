import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class adminGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    // Get the user from localStorage
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      return this.router.createUrlTree(['/login']);
    }
    
    const user = JSON.parse(userStr);
    if (user.role === 'Admin') {
      return true;
    }
    
    // Redirect to user dashboard if not admin
    return this.router.createUrlTree(['/user']);
  }
}