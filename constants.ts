import { UserRole, Event, Transaction, AttendanceRecord } from './types';

export const APP_NAME = "SmartCampus ERP";

export const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Advanced AI Workshop',
    description: 'Learn the basics of Generative AI with Google Gemini.',
    date: '2024-06-15T10:00:00',
    location: 'Tech Hall A',
    coordinates: { lat: 37.7749, lng: -122.4194 }, // Example coords
    attendees: 120,
    type: 'ACADEMIC'
  },
  {
    id: '2',
    title: 'Annual Sports Meet',
    description: 'Inter-department football and cricket tournament.',
    date: '2024-06-20T09:00:00',
    location: 'Main Stadium',
    attendees: 500,
    type: 'SPORTS'
  },
  {
    id: '3',
    title: 'Cultural Night 2024',
    description: 'Music, dance, and drama performances by students.',
    date: '2024-07-01T18:00:00',
    location: 'Auditorium',
    attendees: 850,
    type: 'CULTURAL'
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'tx_101', date: '2024-05-01', amount: 2500, status: 'PAID', description: 'Semester 4 Tuition Fee' },
  { id: 'tx_102', date: '2024-05-10', amount: 150, status: 'PAID', description: 'Library Fine' },
  { id: 'tx_103', date: '2024-06-01', amount: 500, status: 'PENDING', description: 'Exam Registration Fee' },
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { id: 'sub_1', subject: 'Data Structures', totalClasses: 40, attendedClasses: 38, percentage: 95, lastAttended: '2024-06-01' },
  { id: 'sub_2', subject: 'Operating Systems', totalClasses: 35, attendedClasses: 28, percentage: 80, lastAttended: '2024-05-28' },
  { id: 'sub_3', subject: 'Computer Networks', totalClasses: 38, attendedClasses: 30, percentage: 78.9, lastAttended: '2024-05-30' },
  { id: 'sub_4', subject: 'Software Engineering', totalClasses: 30, attendedClasses: 29, percentage: 96.6, lastAttended: '2024-06-02' },
];

export const NAVIGATION_LINKS = {
  [UserRole.ADMIN]: [
    { name: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
    { name: 'Events Management', path: '/events', icon: 'Calendar' },
    { name: 'Finance Overview', path: '/finance', icon: 'DollarSign' },
    { name: 'User Management', path: '/users', icon: 'Users' },
  ],
  [UserRole.STUDENT]: [
    { name: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
    { name: 'My Events', path: '/events', icon: 'Calendar' },
    { name: 'Attendance', path: '/attendance', icon: 'CheckCircle' },
    { name: 'Fees & Payments', path: '/finance', icon: 'CreditCard' },
  ],
  [UserRole.FACULTY]: [
    { name: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
    { name: 'Class Schedule', path: '/schedule', icon: 'Clock' },
    { name: 'Student Attendance', path: '/attendance', icon: 'Users' },
  ]
};