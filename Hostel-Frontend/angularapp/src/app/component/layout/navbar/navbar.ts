import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  private readonly router = inject(Router);
  protected readonly user = signal<any | null>(this.getStoredUser());
  protected readonly isAuthenticated = computed(() => !!localStorage.getItem('token'));
  protected readonly isAdmin = computed(() => this.user()?.role === 'Admin');
  protected readonly isStaff = computed(() => this.user()?.role === 'Warden');

  private getStoredUser() {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  }

  async logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.user.set(null);
    await this.router.navigate(['/login']);
  }
}


