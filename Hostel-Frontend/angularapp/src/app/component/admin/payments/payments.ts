import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../service/api.service';
import { Payment, User } from '../../../model/types';

@Component({
  selector: 'app-admin-payments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './payments.html',
  styleUrl: './payments.css'
})
export class AdminPayments {
  private readonly api = inject(ApiService);
  private readonly fb = inject(FormBuilder);

  protected readonly payments = signal<Payment[]>([]);
  protected readonly users = signal<User[]>([]);
  protected readonly error = signal<string>('');

  protected readonly form = this.fb.group({
    userId: ['', Validators.required],
    amount: [0, [Validators.required, Validators.min(1)]]
  });

  async ngOnInit() {
    try {
      const [p, u] = await Promise.all([
        this.api.getPayments().toPromise(),
        this.api.getUsers().toPromise()
      ]);
      this.payments.set(p || []);
      this.users.set(u || []);
    } catch { this.error.set('Failed to load payments'); }
  }

  async create() {
    if (this.form.invalid) return;
    try {
      const user = this.users().find(u => u.userId === Number(this.form.value.userId));
      if (!user) return;
      const created = await this.api.createPayment({ user, amount: Number(this.form.value.amount) } as Payment).toPromise();
      this.payments.set([...(this.payments() || []), created as Payment]);
      this.form.reset({ amount: 0 });
    } catch { this.error.set('Failed to create payment'); }
  }
}


