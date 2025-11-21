export enum UserRole {
  ADMIN = 'ADMIN',
  STUDENT = 'STUDENT',
  FACULTY = 'FACULTY'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  coordinates?: { lat: number; lng: number }; // For geofencing
  attendees: number;
  type: 'ACADEMIC' | 'CULTURAL' | 'SPORTS';
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  status: 'PAID' | 'PENDING' | 'OVERDUE';
  description: string;
}

export interface AttendanceRecord {
  id: string;
  subject: string;
  totalClasses: number;
  attendedClasses: number;
  percentage: number;
  lastAttended: string;
}

export interface DashboardStats {
  totalStudents?: number;
  activeEvents?: number;
  revenue?: number;
  attendanceRate?: number;
  myAttendance?: number;
  pendingAssignments?: number;
  upcomingExams?: number;
}