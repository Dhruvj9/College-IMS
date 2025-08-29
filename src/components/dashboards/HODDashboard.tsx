import React from 'react';
import { Users, ClipboardList, Calendar, TrendingUp } from 'lucide-react';
import { mockUsers, mockAssignments, mockCIEs } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

const HODDashboard: React.FC = () => {
  const { user } = useAuth();
  
  const departmentFaculty = mockUsers.filter(u => 
    u.role === 'faculty' && u.department === user?.department
  );
  
  const departmentAssignments = mockAssignments.filter(a => {
    const faculty = mockUsers.find(u => u.id === a.facultyId);
    return faculty?.department === user?.department;
  });

  const departmentCIEs = mockCIEs.filter(c => {
    const faculty = mockUsers.find(u => u.id === c.facultyId);
    return faculty?.department === user?.department;
  });

  const stats = [
    {
      label: 'Faculty Members',
      value: departmentFaculty.length.toString(),
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      label: 'Active Assignments',
      value: departmentAssignments.filter(a => a.status !== 'completed').length.toString(),
      icon: ClipboardList,
      color: 'bg-green-500'
    },
    {
      label: 'Scheduled CIEs',
      value: departmentCIEs.length.toString(),
      icon: Calendar,
      color: 'bg-purple-500'
    },
    {
      label: 'Department Performance',
      value: '89%',
      icon: TrendingUp,
      color: 'bg-amber-500'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">HOD Dashboard</h1>
        <p className="text-gray-600">{user?.department} Department Overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Faculty Members */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Faculty Members</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {departmentFaculty.map((faculty) => (
                <div key={faculty.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{faculty.name}</p>
                      <p className="text-sm text-gray-500">{faculty.employeeId}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Active
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Assignments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Assignments</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {departmentAssignments.map((assignment) => (
                <div key={assignment.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-900">{assignment.title}</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      assignment.status === 'completed' ? 'bg-green-100 text-green-800' :
                      assignment.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {assignment.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{assignment.description}</p>
                  <p className="text-xs text-gray-500">
                    Due: {new Date(assignment.dueDate).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HODDashboard;