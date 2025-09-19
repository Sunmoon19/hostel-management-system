import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../service/api.service';
import { Complaint, User } from '../../../model/types';

@Component({
  selector: 'app-admin-complaints',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './complaints.html',
  styleUrl: './complaints.css'
})
export class AdminComplaints {
  private readonly api = inject(ApiService);
  private readonly fb = inject(FormBuilder);

  protected readonly complaints = signal<Complaint[]>([]);
  protected readonly users = signal<User[]>([]);
  protected readonly error = signal<string>('');

  protected readonly form = this.fb.group({
    userId: ['', Validators.required],
    title: ['', Validators.required],
    description: ['', Validators.required]
  });

  async ngOnInit() {
    try {
      const [c, u] = await Promise.all([
        this.api.getComplaints().toPromise(),
        this.api.getUsers().toPromise()
      ]);
      this.complaints.set(c || []);
      this.users.set(u || []);
    } catch { this.error.set('Failed to load complaints'); }
  }

  async create() {
    if (this.form.invalid) return;
    try {
      const user = this.users().find(u => u.userId === Number(this.form.value.userId));
      if (!user) return;
      const created = await this.api.createComplaint({
        user,
        title: this.form.value.title as string,
        description: this.form.value.description as string
      } as Complaint).toPromise();
      this.complaints.set([...(this.complaints() || []), created as Complaint]);
      this.form.reset({ title: '', description: '' });
    } catch { this.error.set('Failed to create complaint'); }
  }

  async setStatus(complaintId?: number, status?: string) {
    // Placeholder – backend update endpoint not defined; skip for now
  }
}


