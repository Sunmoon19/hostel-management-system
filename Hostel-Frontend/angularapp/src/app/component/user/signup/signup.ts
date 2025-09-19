import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../../service/api.service';
import { firstValueFrom, timeout } from 'rxjs';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  private readonly router = inject(Router);
  private readonly api = inject(ApiService);
  private readonly fb = inject(FormBuilder);

  signupForm: FormGroup;
  isLoading = false;
  error = '';

  constructor() {
    this.signupForm = this.fb.group({
      role: ['', [Validators.required]],
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      // Allow Indian numbers: optional leading 0, then 10 digits starting 6-9
      contactNumber: ['', [Validators.required, Validators.pattern(/^0?[6-9]\d{9}$/)]],
      address: ['', [Validators.required]],
      // Student specific fields
      studentId: [''],
      course: [''],
      // Staff specific fields
      staffId: [''],
      department: ['']
    });

    // Add or remove validators based on role selection
    this.signupForm.get('role')?.valueChanges.subscribe(role => {
      const studentFields = ['studentId', 'course'];
      const staffFields = ['staffId', 'department'];

      if (role === 'Student') {
        studentFields.forEach(field => {
          this.signupForm.get(field)?.setValidators([Validators.required]);
        });
        staffFields.forEach(field => {
          this.signupForm.get(field)?.clearValidators();
          this.signupForm.get(field)?.setValue('');
        });
      } else if (role === 'Warden') {
        staffFields.forEach(field => {
          this.signupForm.get(field)?.setValidators([Validators.required]);
        });
        studentFields.forEach(field => {
          this.signupForm.get(field)?.clearValidators();
          this.signupForm.get(field)?.setValue('');
        });
      } else {
        [...studentFields, ...staffFields].forEach(field => {
          this.signupForm.get(field)?.clearValidators();
          this.signupForm.get(field)?.setValue('');
        });
      }

      [...studentFields, ...staffFields].forEach(field => {
        this.signupForm.get(field)?.updateValueAndValidity();
      });
    });
  }

  async onSubmit() {
    if (this.signupForm.invalid) return;

    this.isLoading = true;
    this.error = '';

    try {
      const formValue = this.signupForm.value;
      
      // Normalize contact number: remove non-digits
      if (formValue.contactNumber) {
        formValue.contactNumber = String(formValue.contactNumber).replace(/\D+/g, '');
      }

      // Create new user with role-specific data
      const userData = {
        name: formValue.name,
        email: formValue.email,
        password: formValue.password,
        role: formValue.role,
        contactNumber: formValue.contactNumber,
        address: formValue.address,
        // Include role-specific fields based on selection
        ...(formValue.role === 'Student' ? {
          studentId: formValue.studentId,
          course: formValue.course
        } : formValue.role === 'Warden' ? {
          staffId: formValue.staffId,
          department: formValue.department
        } : {})
      };

      console.log('Submitting user data:', userData);
      const newUser = await firstValueFrom(this.api.createUser(userData));

      // Store user info
      localStorage.setItem('user', JSON.stringify(newUser));
      localStorage.setItem('token', 'dummy-token');

      // Redirect based on role
      switch (formValue.role) {
        case 'Admin':
          await this.router.navigate(['/admin']);
          break;
        case 'Warden':
          await this.router.navigate(['/staff']);
          break;
        default:
          await this.router.navigate(['/user']);
      }
    } catch (err: any) {
      console.error('Signup error:', err);
      if (err.status === 409) {
        this.error = 'Email already exists';
      } else if (err.status === 0) {
        this.error = 'Unable to connect to server. Please check your internet connection.';
      } else {
        this.error = err.error?.message || 'An error occurred. Please try again.';
      }
    } finally {
      this.isLoading = false;
    }
  }
}
