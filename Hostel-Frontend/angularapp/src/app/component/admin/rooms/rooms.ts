import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../service/api.service';
import { Room } from '../../../model/types';

@Component({
  selector: 'app-admin-rooms',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './rooms.html',
  styleUrl: './rooms.css'
})
export class AdminRooms {
  private readonly api = inject(ApiService);
  private readonly fb = inject(FormBuilder);

  protected readonly rooms = signal<Room[]>([]);
  protected readonly error = signal<string>('');

  protected readonly form = this.fb.group({
    roomNumber: ['', Validators.required],
    capacity: [1, Validators.required]
  });

  ngOnInit() { this.load(); }

  async load() {
    try {
      const list = await this.api.getRooms().toPromise();
      this.rooms.set(list || []);
    } catch { this.error.set('Failed to load rooms'); }
  }

  async create() {
    if (this.form.invalid) return;
    try {
      const created = await this.api.createRoom({
        ...this.form.value,
        currentOccupants: 0,
        status: 'Available'
      } as unknown as Room).toPromise();
      this.rooms.set([...(this.rooms() || []), created as Room]);
      this.form.reset({ capacity: 1 });
    } catch { this.error.set('Failed to create room'); }
  }

  async remove(roomId?: number) {
    if (!roomId) return;
    try {
      await this.api.deleteRoom(roomId).toPromise();
      this.rooms.set(this.rooms().filter(r => r.roomId !== roomId));
    } catch { this.error.set('Failed to delete room'); }
  }
}


