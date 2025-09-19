import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../service/api.service';
import { LoadingSpinner } from '../../../shared/components/loading-spinner/loading-spinner';
import { ErrorMessage } from '../../../shared/components/error-message/error-message';
import { SuccessMessage } from '../../../shared/components/success-message/success-message';
import { Payment } from '../../../model/types';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-user-payments',
  standalone: true,
  imports: [CommonModule, FormsModule, LoadingSpinner, ErrorMessage],
  templateUrl: './payments.html',
  styleUrl: './payments.css'
})
export class Payments implements OnInit {
  private readonly api = inject(ApiService);
  
  payments: Payment[] = [];
  isLoading = false;
  error: string | null = null;

  constructor() {}

  ngOnInit() {
    this.loadPayments();
  }

  async loadPayments() {
    this.isLoading = true;
    this.error = null;
    
    try {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        this.payments = await firstValueFrom(this.api.getPaymentsByUser(user.id));
      } else {
        this.payments = await firstValueFrom(this.api.getPayments());
      }
    } catch (err) {
      this.error = 'Failed to load payments. Please try again later.';
      console.error('Error loading payments:', err);
    } finally {
      this.isLoading = false;
    }
  }

  getPaymentStatusColor(status: string): string {
    switch (status.toLowerCase()) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }
}


