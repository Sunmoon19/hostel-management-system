import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../service/api.service';
import { User } from '../../../model/types';

@Component({
  selector: 'app-staff-students',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students {
  private readonly api = inject(ApiService);

  protected readonly students = signal<User[]>([]);
  protected readonly isLoading = signal<boolean>(false);
  protected readonly error = signal<string>('');

  ngOnInit() {
    this.load();
  }

  async load() {
    this.isLoading.set(true);
    this.error.set('');
    try {
      const list = await this.api.getUsersPage({ role: 'Student', page: 0, size: 50 }).toPromise();
      this.students.set(list?.content || []);
    } catch (e) {
      this.error.set('Failed to load students');
    } finally {
      this.isLoading.set(false);
    }
  }

  protected getCourse(user: User): string {
    return (user as any)?.course ?? '-';
  }

  protected getStudentId(user: User): string {
    return (user as any)?.studentId ?? '-';
  }
}


