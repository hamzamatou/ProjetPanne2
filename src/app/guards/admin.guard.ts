import { Injectable } from '@angular/core';
import { CanActivate, CanActivateFn, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
    constructor(private router: Router) {}

  canActivate(): boolean {
    const role = localStorage.getItem('role'); // role = "ADMIN"
     if (role !== 'ADMIN') {
      this.router.navigate(['/login']);  // ⭐ redirection login
      return false;
    }
    return role === 'ADMIN';
  }
}
