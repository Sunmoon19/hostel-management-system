import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../service/api.service';
import { LoadingSpinner } from '../../../shared/components/loading-spinner/loading-spinner';
import { ErrorMessage } from '../../../shared/components/error-message/error-message';
import { SuccessMessage } from '../../../shared/components/success-message/success-message';
import { Complaint } from '../../../model/types';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-user-complaints',
  standalone: true,
  imports: [CommonModule, FormsModule, LoadingSpinner, ErrorMessage, SuccessMessage],
  templateUrl: './complaints.html',
  styleUrl: './complaints.css'
})
export class Complaints implements OnInit {
  private readonly api = inject(ApiService);
  
  complaints: Complaint[] = [];
  newComplaint = {
    title: '',
    description: '',
    user: undefined as any,
    status: 'Open' as const
  };
  
  isLoading = false;
  isSubmitting = false;
  error: string | null = null;
  success: string | null = null;

  constructor() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const user = JSON.parse(userStr);
      this.newComplaint.user = user;
    }
  }

  ngOnInit() {
    this.loadComplaints();
  }

  async loadComplaints() {
    this.isLoading = true;
    this.error = null;
    
    try {
      // If we have a userId, get complaints for that user, otherwise get all complaints
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        const userId = user.userId ?? user.id;
        this.complaints = await firstValueFrom(this.api.getComplaintsByUser(userId));
      } else {
        this.complaints = await firstValueFrom(this.api.getComplaints());
      }
    } catch (err) {
      this.error = 'Failed to load complaints. Please try again later.';
      console.error('Error loading complaints:', err);
    } finally {
      this.isLoading = false;
    }
  }

  async submitComplaint() {
    if (!this.newComplaint.title || !this.newComplaint.description) {
      return;
    }

    this.isSubmitting = true;
    this.error = null;
    this.success = null;

    try {
      await firstValueFrom(this.api.createComplaint(this.newComplaint as any));
      this.success = 'Complaint submitted successfully!';
      this.newComplaint.title = '';
      this.newComplaint.description = '';
      await this.loadComplaints();
    } catch (err) {
      this.error = 'Failed to submit complaint. Please try again later.';
      console.error('Error submitting complaint:', err);
    } finally {
      this.isSubmitting = false;
    }
  }
}
