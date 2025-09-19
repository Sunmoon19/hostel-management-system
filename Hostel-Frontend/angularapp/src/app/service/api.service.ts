import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Allocation, Complaint, LeaveRequest, Page, Payment, Room, User } from '../model/types';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);

  // Users
  createUser(user: User): Observable<User> {
    return this.http.post<User>('/users', user);
  }
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>('/users');
  }
  getUsersPage(params: { role?: string; q?: string; page?: number; size?: number }): Observable<Page<User>> {
    let httpParams = new HttpParams();
    if (params.role) httpParams = httpParams.set('role', params.role);
    if (params.q) httpParams = httpParams.set('q', params.q);
    if (params.page !== undefined) httpParams = httpParams.set('page', params.page);
    if (params.size !== undefined) httpParams = httpParams.set('size', params.size);
    return this.http.get<Page<User>>('/users/page', { params: httpParams });
  }
  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`/users/${id}`);
  }
  getUserByEmail(email: string): Observable<User> {
    return this.http.get<User>(`/users/email/${encodeURIComponent(email)}`);
  }
  deleteUser(id: number): Observable<string> {
    return this.http.delete(`/api/users/${id}`, { responseType: 'text' });
  }

  // Rooms
  createRoom(room: Room): Observable<Room> { return this.http.post<Room>('/api/rooms', room); }
  getRooms(): Observable<Room[]> { return this.http.get<Room[]>('/api/rooms'); }
  getRoomsPage(params: { status?: string; q?: string; page?: number; size?: number }): Observable<Page<Room>> {
    let httpParams = new HttpParams();
    if (params.status) httpParams = httpParams.set('status', params.status);
    if (params.q) httpParams = httpParams.set('q', params.q);
    if (params.page !== undefined) httpParams = httpParams.set('page', params.page);
    if (params.size !== undefined) httpParams = httpParams.set('size', params.size);
    return this.http.get<Page<Room>>('/api/rooms/page', { params: httpParams });
  }
  getRoomById(id: number): Observable<Room> { return this.http.get<Room>(`/api/rooms/${id}`); }
  getRoomsByStatus(status: string): Observable<Room[]> { return this.http.get<Room[]>(`/api/rooms/status/${encodeURIComponent(status)}`); }
  deleteRoom(id: number): Observable<string> { return this.http.delete(`/api/rooms/${id}`, { responseType: 'text' }); }

  // Allocations
  createAllocation(allocation: Allocation): Observable<Allocation> { return this.http.post<Allocation>('/api/allocations', allocation); }
  getAllocations(): Observable<Allocation[]> { return this.http.get<Allocation[]>('/api/allocations'); }
  getAllocationsPage(params: { userId?: number; page?: number; size?: number }): Observable<Page<Allocation>> {
    let httpParams = new HttpParams();
    if (params.userId !== undefined) httpParams = httpParams.set('userId', params.userId);
    if (params.page !== undefined) httpParams = httpParams.set('page', params.page);
    if (params.size !== undefined) httpParams = httpParams.set('size', params.size);
    return this.http.get<Page<Allocation>>('/api/allocations/page', { params: httpParams });
  }
  getAllocationById(id: number): Observable<Allocation> { return this.http.get<Allocation>(`/api/allocations/${id}`); }
  getAllocationsByUser(userId: number): Observable<Allocation[]> { return this.http.get<Allocation[]>(`/api/allocations/user/${userId}`); }
  deleteAllocation(id: number): Observable<string> { return this.http.delete(`/api/allocations/${id}`, { responseType: 'text' }); }

  // Payments
  createPayment(payment: Payment): Observable<Payment> { return this.http.post<Payment>('/api/payments', payment); }
  getPayments(): Observable<Payment[]> { return this.http.get<Payment[]>('/api/payments'); }
  getPaymentsPage(params: { status?: string; userId?: number; page?: number; size?: number }): Observable<Page<Payment>> {
    let httpParams = new HttpParams();
    if (params.status) httpParams = httpParams.set('status', params.status);
    if (params.userId !== undefined) httpParams = httpParams.set('userId', params.userId);
    if (params.page !== undefined) httpParams = httpParams.set('page', params.page);
    if (params.size !== undefined) httpParams = httpParams.set('size', params.size);
    return this.http.get<Page<Payment>>('/api/payments/page', { params: httpParams });
  }
  getPaymentById(id: number): Observable<Payment> { return this.http.get<Payment>(`/api/payments/${id}`); }
  getPaymentsByUser(userId: number): Observable<Payment[]> { return this.http.get<Payment[]>(`/api/payments/user/${userId}`); }
  getPaymentsByStatus(status: string): Observable<Payment[]> { return this.http.get<Payment[]>(`/api/payments/status/${encodeURIComponent(status)}`); }
  deletePayment(id: number): Observable<string> { return this.http.delete(`/api/payments/${id}`, { responseType: 'text' }); }

  // Complaints
  createComplaint(complaint: Complaint): Observable<Complaint> { return this.http.post<Complaint>('/api/complaints', complaint); }
  getComplaints(): Observable<Complaint[]> { return this.http.get<Complaint[]>('/api/complaints'); }
  getComplaintsPage(params: { status?: string; userId?: number; page?: number; size?: number }): Observable<Page<Complaint>> {
    let httpParams = new HttpParams();
    if (params.status) httpParams = httpParams.set('status', params.status);
    if (params.userId !== undefined) httpParams = httpParams.set('userId', params.userId);
    if (params.page !== undefined) httpParams = httpParams.set('page', params.page);
    if (params.size !== undefined) httpParams = httpParams.set('size', params.size);
    return this.http.get<Page<Complaint>>('/api/complaints/page', { params: httpParams });
  }
  getComplaintById(id: number): Observable<Complaint> { return this.http.get<Complaint>(`/api/complaints/${id}`); }
  getComplaintsByUser(userId: number): Observable<Complaint[]> { return this.http.get<Complaint[]>(`/api/complaints/user/${userId}`); }
  getComplaintsByStatus(status: string): Observable<Complaint[]> { return this.http.get<Complaint[]>(`/api/complaints/status/${encodeURIComponent(status)}`); }
  deleteComplaint(id: number): Observable<string> { return this.http.delete(`/api/complaints/${id}`, { responseType: 'text' }); }

  // Leave Requests
  createLeaveRequest(req: LeaveRequest): Observable<LeaveRequest> { return this.http.post<LeaveRequest>('/api/leave-requests', req); }
  getLeaveRequests(): Observable<LeaveRequest[]> { return this.http.get<LeaveRequest[]>('/api/leave-requests'); }
  getLeaveRequestsPage(params: { status?: string; userId?: number; page?: number; size?: number }): Observable<Page<LeaveRequest>> {
    let httpParams = new HttpParams();
    if (params.status) httpParams = httpParams.set('status', params.status);
    if (params.userId !== undefined) httpParams = httpParams.set('userId', params.userId);
    if (params.page !== undefined) httpParams = httpParams.set('page', params.page);
    if (params.size !== undefined) httpParams = httpParams.set('size', params.size);
    return this.http.get<Page<LeaveRequest>>('/api/leave-requests/page', { params: httpParams });
  }
  getLeaveRequestById(id: number): Observable<LeaveRequest> { return this.http.get<LeaveRequest>(`/api/leave-requests/${id}`); }
  getLeaveRequestsByUser(userId: number): Observable<LeaveRequest[]> { return this.http.get<LeaveRequest[]>(`/api/leave-requests/user/${userId}`); }
  getLeaveRequestsByStatus(status: string): Observable<LeaveRequest[]> { return this.http.get<LeaveRequest[]>(`/api/leave-requests/status/${encodeURIComponent(status)}`); }
  deleteLeaveRequest(id: number): Observable<string> { return this.http.delete(`/api/leave-requests/${id}`, { responseType: 'text' }); }
}





