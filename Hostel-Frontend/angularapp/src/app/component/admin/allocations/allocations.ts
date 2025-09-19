import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../service/api.service';
import { Allocation, Room, User } from '../../../model/types';

@Component({
  selector: 'app-admin-allocations',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './allocations.html',
  styleUrl: './allocations.css'
})
export class AdminAllocations {
  private readonly api = inject(ApiService);
  private readonly fb = inject(FormBuilder);

  protected readonly allocations = signal<Allocation[]>([]);
  protected readonly users = signal<User[]>([]);
  protected readonly rooms = signal<Room[]>([]);
  protected readonly error = signal<string>('');

  protected readonly form = this.fb.group({
    userId: ['', Validators.required],
    roomId: ['', Validators.required]
  });

  async ngOnInit() {
    try {
      const [allocs, users, rooms] = await Promise.all([
        this.api.getAllocations().toPromise(),
        this.api.getUsers().toPromise(),
        this.api.getRooms().toPromise()
      ]);
      this.allocations.set(allocs || []);
      this.users.set(users || []);
      this.rooms.set(rooms || []);
    } catch { this.error.set('Failed to load allocations'); }
  }

  async create() {
    if (this.form.invalid) return;
    try {
      const user = this.users().find(u => u.userId === Number(this.form.value.userId));
      const room = this.rooms().find(r => r.roomId === Number(this.form.value.roomId));
      if (!user || !room) return;
      const created = await this.api.createAllocation({ user, room } as Allocation).toPromise();
      this.allocations.set([...(this.allocations() || []), created as Allocation]);
    } catch { this.error.set('Failed to create allocation'); }
  }

  async remove(allocationId?: number) {
    if (!allocationId) return;
    try {
      await this.api.deleteAllocation(allocationId).toPromise();
      this.allocations.set(this.allocations().filter(a => a.allocationId !== allocationId));
    } catch { this.error.set('Failed to delete allocation'); }
  }
}


