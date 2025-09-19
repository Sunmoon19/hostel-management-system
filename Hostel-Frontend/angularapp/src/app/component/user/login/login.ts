import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../../service/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private readonly router = inject(Router);
  private readonly api = inject(ApiService);
  private readonly fb = inject(FormBuilder);

  loginForm: FormGroup;
  isLoading = false;
  error = '';

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  async onSubmit() {
    if (this.loginForm.invalid) return;

    this.isLoading = true;
    this.error = '';

    try {
      const { email, password } = this.loginForm.value;
      const user = await this.api.getUserByEmail(email).toPromise();

      if (!user) {
        this.error = 'Invalid email or password';
        return;
      }

      if (user.password !== password) {
        this.error = 'Invalid email or password';
        return;
      }

      // Store user info
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', 'dummy-token'); // In a real app, we'd get this from the backend

      // Redirect based on role
      switch (user.role) {
        case 'Admin':
          await this.router.navigate(['/admin']);
          break;
        case 'Warden':
          await this.router.navigate(['/staff']);
          break;
        case 'Student':
          await this.router.navigate(['/user']);
          break;
        default:
          this.error = 'Invalid user role';
          localStorage.clear();
          return;
      }
    } catch (err) {
      this.error = 'An error occurred. Please try again.';
      console.error('Login error:', err);
    } finally {
      this.isLoading = false;
    }
  }
}
