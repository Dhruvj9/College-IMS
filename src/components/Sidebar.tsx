import React from 'react';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  BarChart3, 
  Settings,
  Building2,
  ClipboardList,
  FileText,
  Award,
  User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar: React.FC = () => {
  const { user } = useAuth();

  const getMenuItems = () => {
    switch (user?.role) {
      case 'admin':
        return [
          { icon: BarChart3, label: 'Dashboard', href: '#dashboard' },
          { icon: Users, label: 'User Management', href: '#users' },
          { icon: Building2, label: 'Departments', href: '#departments' },
          { icon: Settings, label: 'System Settings', href: '#settings' }
        ];
      case 'hod':
        return [
          { icon: BarChart3, label: 'Dashboard', href: '#dashboard' },
          { icon: Users, label: 'Faculty Management', href: '#faculty' },
          { icon: ClipboardList, label: 'Assignments', href: '#assignments' },
          { icon: Calendar, label: 'Department Schedule', href: '#schedule' },
          { icon: FileText, label: 'Reports', href: '#reports' }
        ];
      case 'faculty':
        return [
          { icon: BarChart3, label: 'Dashboard', href: '#dashboard' },
          { icon: Calendar, label: 'CIE Schedule', href: '#cie-schedule' },
          { icon: BookOpen, label: 'Enter Marks', href: '#marks' },
          { icon: ClipboardList, label: 'My Assignments', href: '#assignments' },
          { icon: Award, label: 'Student Progress', href: '#progress' }
        ];
      case 'student':
        return [
          { icon: BarChart3, label: 'Dashboard', href: '#dashboard' },
          { icon: Calendar, label: 'Exam Schedule', href: '#schedule' },
          { icon: Award, label: 'My Marks', href: '#marks' },
          { icon: ClipboardList, label: 'Assignments', href: '#assignments' },
          { icon: BookOpen, label: 'Resources', href: '#resources' }
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <GraduationCap className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-lg font-bold text-gray-900">IMS Portal</h1>
            <p className="text-sm text-gray-500 capitalize">{user?.role} Panel</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <a
                href={item.href}
                className="flex items-center space-x-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 group"
              >
                <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                <span className="font-medium">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user?.name}
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {user?.role}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;