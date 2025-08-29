import { User, Department, Assignment, CIE, Mark } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@ims.edu',
    name: 'System Administrator',
    role: 'admin',
    employeeId: 'ADM001',
    createdAt: '2024-01-01T00:00:00Z',
    isActive: true
  },
  {
    id: '2',
    email: 'hod.cs@ims.edu',
    name: 'Dr. Sarah Johnson',
    role: 'hod',
    department: 'Computer Science',
    employeeId: 'HOD001',
    createdAt: '2024-01-01T00:00:00Z',
    isActive: true
  },
  {
    id: '3',
    email: 'hod.mech@ims.edu',
    name: 'Dr. Michael Brown',
    role: 'hod',
    department: 'Mechanical Engineering',
    employeeId: 'HOD002',
    createdAt: '2024-01-01T00:00:00Z',
    isActive: true
  },
  {
    id: '4',
    email: 'faculty.cs1@ims.edu',
    name: 'Prof. Emma Wilson',
    role: 'faculty',
    department: 'Computer Science',
    employeeId: 'FAC001',
    createdAt: '2024-01-01T00:00:00Z',
    isActive: true
  },
  {
    id: '5',
    email: 'faculty.cs2@ims.edu',
    name: 'Dr. James Davis',
    role: 'faculty',
    department: 'Computer Science',
    employeeId: 'FAC002',
    createdAt: '2024-01-01T00:00:00Z',
    isActive: true
  },
  {
    id: '6',
    email: 'student1@ims.edu',
    name: 'Alex Thompson',
    role: 'student',
    department: 'Computer Science',
    studentId: 'CS2024001',
    createdAt: '2024-01-01T00:00:00Z',
    isActive: true
  },
  {
    id: '7',
    email: 'student2@ims.edu',
    name: 'Maria Garcia',
    role: 'student',
    department: 'Computer Science',
    studentId: 'CS2024002',
    createdAt: '2024-01-01T00:00:00Z',
    isActive: true
  }
];

export const mockDepartments: Department[] = [
  {
    id: '1',
    name: 'Computer Science',
    code: 'CS',
    hodId: '2',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Mechanical Engineering',
    code: 'ME',
    hodId: '3',
    createdAt: '2024-01-01T00:00:00Z'
  }
];

export const mockAssignments: Assignment[] = [
  {
    id: '1',
    title: 'Database Design Project',
    description: 'Design and implement a complete database system for a library management system',
    facultyId: '4',
    departmentId: '1',
    dueDate: '2024-03-15T23:59:59Z',
    createdAt: '2024-02-01T00:00:00Z',
    status: 'in-progress'
  },
  {
    id: '2',
    title: 'Algorithm Analysis Report',
    description: 'Analyze time and space complexity of sorting algorithms',
    facultyId: '5',
    departmentId: '1',
    dueDate: '2024-03-20T23:59:59Z',
    createdAt: '2024-02-05T00:00:00Z',
    status: 'pending'
  }
];

export const mockCIEs: CIE[] = [
  {
    id: '1',
    title: 'Mid-Term Examination',
    subject: 'Database Management Systems',
    facultyId: '4',
    departmentId: '1',
    scheduledDate: '2024-03-10T09:00:00Z',
    duration: 120,
    maxMarks: 50,
    venue: 'Room 101',
    instructions: 'Bring calculator and writing materials',
    createdAt: '2024-02-01T00:00:00Z'
  },
  {
    id: '2',
    title: 'Quiz 1',
    subject: 'Data Structures and Algorithms',
    facultyId: '5',
    departmentId: '1',
    scheduledDate: '2024-03-12T14:00:00Z',
    duration: 60,
    maxMarks: 25,
    venue: 'Room 203',
    instructions: 'No external materials allowed',
    createdAt: '2024-02-03T00:00:00Z'
  }
];

export const mockMarks: Mark[] = [
  {
    id: '1',
    studentId: '6',
    cieId: '1',
    marksObtained: 42,
    maxMarks: 50,
    percentage: 84,
    grade: 'A',
    enteredBy: '4',
    enteredAt: '2024-03-11T10:00:00Z'
  },
  {
    id: '2',
    studentId: '7',
    cieId: '1',
    marksObtained: 38,
    maxMarks: 50,
    percentage: 76,
    grade: 'B+',
    enteredBy: '4',
    enteredAt: '2024-03-11T10:05:00Z'
  }
];