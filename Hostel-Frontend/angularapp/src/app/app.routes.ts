import { Routes } from '@angular/router';
import { LandingPage } from './component/user/landing-page/landing-page';
import { Login } from './component/user/login/login';
import { Signup } from './component/user/signup/signup';
import { ForgotPassword } from './component/user/forgot-password/forgot-password';
import { UserDashboard } from './component/user/user-dashboard/user-dashboard';
import { StaffDashboard } from './component/staff/staff-dashboard/staff-dashboard';
import { AdminDashboard } from './component/admin/admin-dashboard/admin-dashboard';
import { authGuard } from './guard/auth.guard';
import { adminGuard } from './guard/admin.guard';
import { staffGuard } from './guard/staff.guard';

export const routes: Routes = [
  { path: '', component: LandingPage },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'forgot-password', component: ForgotPassword },
  { 
    path: 'user', 
    component: UserDashboard, 
    canActivate: [authGuard],
    data: { roles: ['Student'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./component/user/dashboard/dashboard').then(m => m.Dashboard) },
      { path: 'profile', loadComponent: () => import('./component/user/profile/profile').then(m => m.Profile) },
      { path: 'rooms', loadComponent: () => import('./component/user/rooms/rooms').then(m => m.Rooms) },
      { path: 'complaints', loadComponent: () => import('./component/user/complaints/complaints').then(m => m.Complaints) },
      { path: 'payments', loadComponent: () => import('./component/user/payments/payments').then(m => m.Payments) },
      { path: 'leave-requests', loadComponent: () => import('./component/user/leave-requests/leave-requests').then(m => m.LeaveRequests) }
    ]
  },
  {
    path: 'staff',
    component: StaffDashboard,
    canActivate: [authGuard, staffGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./component/staff/dashboard/dashboard').then(m => m.Dashboard) },
      { path: 'profile', loadComponent: () => import('./component/staff/profile/profile').then(m => m.Profile) },
      { path: 'students', loadComponent: () => import('./component/staff/students/students').then(m => m.Students) },
      { path: 'rooms', loadComponent: () => import('./component/staff/rooms/rooms').then(m => m.Rooms) },
      { path: 'complaints', loadComponent: () => import('./component/staff/complaints/complaints').then(m => m.Complaints) },
      { path: 'leave-requests', loadComponent: () => import('./component/staff/leave-requests/leave-requests').then(m => m.LeaveRequests) },
      { path: 'visitor-log', loadComponent: () => import('./component/staff/visitor-log/visitor-log').then(m => m.VisitorLog) }
    ]
  },
  {
    path: 'admin',
    component: AdminDashboard,
    canActivate: [authGuard, adminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./component/admin/dashboard/dashboard').then(m => m.Dashboard) },
      { path: 'users', loadComponent: () => import('./component/admin/users/users').then(m => m.AdminUsers) },
      { path: 'rooms', loadComponent: () => import('./component/admin/rooms/rooms').then(m => m.AdminRooms) },
      { path: 'allocations', loadComponent: () => import('./component/admin/allocations/allocations').then(m => m.AdminAllocations) },
      { path: 'staff', loadComponent: () => import('./component/admin/staff/staff').then(m => m.Staff) },
      { path: 'complaints', loadComponent: () => import('./component/admin/complaints/complaints').then(m => m.AdminComplaints) },
      { path: 'payments', loadComponent: () => import('./component/admin/payments/payments').then(m => m.AdminPayments) },
      { path: 'leave-requests', loadComponent: () => import('./component/admin/leave-requests/leave-requests').then(m => m.LeaveRequests) },
      { path: 'settings', loadComponent: () => import('./component/admin/settings/settings').then(m => m.Settings) }
    ]
  },
  { path: '**', loadComponent: () => import('./component/error/not-found/not-found').then(m => m.NotFound) }
];
