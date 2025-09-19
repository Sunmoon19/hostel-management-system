import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../service/api.service';
import { User } from '../../../model/types';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class AdminUsers {
  private readonly api = inject(ApiService);
  private readonly fb = inject(FormBuilder);

  protected readonly users = signal<User[]>([]);
  protected readonly isLoading = signal<boolean>(false);
  protected readonly error = signal<string>('');

  protected readonly form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: ['Student', Validators.required],
    contactNumber: [''],
    address: ['']
  });

  ngOnInit() {
    this.load();
  }

  async load() {
    this.isLoading.set(true);
    this.error.set('');
    try {
      const list = await this.api.getUsers().toPromise();
      this.users.set(list || []);
    } catch (e) {
      this.error.set('Failed to load users');
    } finally {
      this.isLoading.set(false);
    }
  }

  async create() {
    if (this.form.invalid) return;
    this.isLoading.set(true);
    this.error.set('');
    try {
      const user = await this.api.createUser(this.form.value as User).toPromise();
      this.users.set([...(this.users() || []), user as User]);
      this.form.reset({ role: 'Student' });
    } catch (e) {
      this.error.set('Failed to create user');
    } finally {
      this.isLoading.set(false);
    }
  }

  async remove(userId?: number) {
    if (!userId) return;
    this.isLoading.set(true);
    this.error.set('');
    try {
      await this.api.deleteUser(userId).toPromise();
      this.users.set(this.users().filter(u => u.userId !== userId));
    } catch (e) {
      this.error.set('Failed to delete user');
    } finally {
      this.isLoading.set(false);
    }
  }
}


