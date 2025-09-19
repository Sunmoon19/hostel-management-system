import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../service/api.service';
import { User } from '../../../model/types';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {
  private readonly api = inject(ApiService);
  protected readonly user = signal<User | null>(null);
  protected readonly isLoading = signal<boolean>(false);
  protected readonly error = signal<string>('');

  ngOnInit() {
    this.load();
  }

  async load() {
    const stored = localStorage.getItem('user');
    if (!stored) return;
    const u = JSON.parse(stored) as User;
    if (!u?.email) return;
    this.isLoading.set(true);
    this.error.set('');
    try {
      const fresh = await this.api.getUserByEmail(u.email).toPromise();
      this.user.set(fresh || u);
    } catch (e) {
      this.error.set('Failed to load profile');
      this.user.set(u);
    } finally {
      this.isLoading.set(false);
    }
  }

  protected getCourse(): string {
    return (this.user() as any)?.course ?? '-';
  }

  protected getStudentId(): string {
    return (this.user() as any)?.studentId ?? '-';
  }
}


