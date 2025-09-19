import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../service/api.service';
import { LoadingSpinner } from '../../../shared/components/loading-spinner/loading-spinner';
import { ErrorMessage } from '../../../shared/components/error-message/error-message';
import { SuccessMessage } from '../../../shared/components/success-message/success-message';
import { LeaveRequest } from '../../../model/types';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-user-leave-requests',
  standalone: true,
  imports: [CommonModule, FormsModule, LoadingSpinner, ErrorMessage, SuccessMessage],
  templateUrl: './leave-requests.html',
  styleUrl: './leave-requests.css'
})
export class LeaveRequests implements OnInit {
  private readonly api = inject(ApiService);
  
  leaveRequests: LeaveRequest[] = [];
  newLeaveRequest: Partial<LeaveRequest> = {
    fromDate: '',
    toDate: '',
    reason: '',
    status: 'Pending',
    user: undefined
  };
  
  isLoading = false;
  isSubmitting = false;
  error: string | null = null;
  success: string | null = null;

  constructor() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const user = JSON.parse(userStr);
      this.newLeaveRequest.user = user;
    }
  }

  ngOnInit() {
    this.loadLeaveRequests();
  }

  async loadLeaveRequests() {
    this.isLoading = true;
    this.error = null;
    
    try {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        const userId = user.userId ?? user.id;
        this.leaveRequests = await firstValueFrom(this.api.getLeaveRequestsByUser(userId));
      } else {
        this.leaveRequests = await firstValueFrom(this.api.getLeaveRequests());
      }
    } catch (err) {
      this.error = 'Failed to load leave requests. Please try again later.';
      console.error('Error loading leave requests:', err);
    } finally {
      this.isLoading = false;
    }
  }

  async submitLeaveRequest() {
    if (!this.newLeaveRequest.fromDate || !this.newLeaveRequest.toDate || !this.newLeaveRequest.reason) {
      return;
    }

    this.isSubmitting = true;
    this.error = null;
    this.success = null;

    try {
      await firstValueFrom(this.api.createLeaveRequest(this.newLeaveRequest as LeaveRequest));
      this.success = 'Leave request submitted successfully!';
      this.newLeaveRequest = {
        ...this.newLeaveRequest,
        fromDate: '',
        toDate: '',
        reason: ''
      };
      await this.loadLeaveRequests();
    } catch (err) {
      this.error = 'Failed to submit leave request. Please try again later.';
      console.error('Error submitting leave request:', err);
    } finally {
      this.isSubmitting = false;
    }
  }

  getStatusColor(status: string | undefined): string {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'pending':
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  }
}


