export interface BaseUser {
  userId?: number;
  name: string;
  email: string;
  password?: string;
  role: 'Admin' | 'Warden' | 'Student';
  contactNumber: string;
  address: string;
}

export interface Student extends BaseUser {
  role: 'Student';
  studentId: string;
  course: string;
  roomAllocation?: Allocation;
  payments?: Payment[];
  complaints?: Complaint[];
  leaveRequests?: LeaveRequest[];
}

export interface Warden extends BaseUser {
  role: 'Warden';
  staffId: string;
  department: string;
  assignedBlocks?: string[];
}

export interface Admin extends BaseUser {
  role: 'Admin';
}

export type User = Student | Warden | Admin;

export interface Room {
  roomId?: number;
  roomNumber: string;
  capacity: number;
  currentOccupants: number;
  status?: string; // Available / Occupied / Maintenance
}

export interface Allocation {
  allocationId?: number;
  user: User;
  room: Room;
  allocationDate?: string; // ISO date
  releaseDate?: string; // ISO date
}

export interface Payment {
  paymentId?: number;
  user: User;
  amount: number;
  paymentDate?: string; // ISO date
  status?: string; // Paid / Pending / Failed
}

export interface Complaint {
  complaintId?: number;
  user: User;
  title: string;
  description: string;
  status?: string; // Open / In-progress / Resolved
  createdDate?: string; // ISO date-time
}

export interface LeaveRequest {
  leaveId?: number;
  user: User;
  fromDate: string; // ISO date
  toDate: string; // ISO date
  reason: string;
  status?: string; // Pending / Approved / Rejected
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}





