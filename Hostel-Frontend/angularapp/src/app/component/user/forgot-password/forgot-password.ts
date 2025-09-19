import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../../service/api.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css'
})
export class ForgotPassword {
  private readonly router = inject(Router);
  private readonly api = inject(ApiService);
  private readonly fb = inject(FormBuilder);

  forgotPasswordForm: FormGroup;
  isLoading = false;
  error = '';
  success = '';

  constructor() {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  async onSubmit() {
    if (this.forgotPasswordForm.invalid) return;

    this.isLoading = true;
    this.error = '';
    this.success = '';

    try {
      const { email } = this.forgotPasswordForm.value;
      
      // Check if user exists
      const user = await this.api.getUserByEmail(email).toPromise();
      if (!user) {
        this.error = 'No account found with this email address';
        return;
      }

      // Send password reset email (in a real app, this would be handled by the backend)
      // For now, we'll just show a success message
      this.success = 'Password reset instructions have been sent to your email address';
      this.forgotPasswordForm.reset();
      
    } catch (err) {
      this.error = 'An error occurred. Please try again.';
      console.error('Forgot password error:', err);
    } finally {
      this.isLoading = false;
    }
  }
}
