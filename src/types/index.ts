export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'hod' | 'faculty' | 'student';
  department?: string;
  employeeId?: string;
  studentId?: string;
  createdAt: string;
  isActive: boolean;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  hodId: string;
  createdAt: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  facultyId: string;
  departmentId: string;
  dueDate: string;
  createdAt: string;
  status: 'pending' | 'in-progress' | 'completed';
}

export interface CIE {
  id: string;
  title: string;
  subject: string;
  facultyId: string;
  departmentId: string;
  scheduledDate: string;
  duration: number; // in minutes
  maxMarks: number;
  venue: string;
  instructions: string;
  createdAt: string;
}

export interface Mark {
  id: string;
  studentId: string;
  cieId: string;
  marksObtained: number;
  maxMarks: number;
  percentage: number;
  grade: string;
  enteredBy: string;
  enteredAt: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  loading: boolean;
}