import React, { useState, useEffect } from 'react';
import { Calendar, BookOpen, Users, Award } from 'lucide-react';
import { apiService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { CIE, Mark } from '../../types';

const FacultyDashboard: React.FC = () => {
  const { user } = useAuth();
  const [cies, setCies] = useState<CIE[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const ciesData = await apiService.getCIEs();
        setCies(ciesData.filter((c: CIE) => c.facultyId === user?.id));
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchData();
  }, [user]);
  
  const upcomingCIEs = cies.filter(c => new Date(c.scheduledDate) > new Date());

  const stats = [
    {
      label: 'Scheduled CIEs',
      value: cies.length.toString(),
      icon: Calendar,
      color: 'bg-blue-500'
    },
    {
      label: 'Upcoming CIEs',
      value: upcomingCIEs.length.toString(),
      icon: BookOpen,
      color: 'bg-green-500'
    },
    {
      label: 'Total Subjects',
      value: new Set(cies.map(c => c.subject)).size.toString(),
      icon: Users,
      color: 'bg-purple-500'
    },
    {
      label: 'This Month',
      value: cies.filter(c => new Date(c.scheduledDate).getMonth() === new Date().getMonth()).length.toString(),
      icon: Award,
      color: 'bg-amber-500'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Faculty Dashboard</h1>
        <p className="text-gray-600">Manage your classes and student evaluations</p>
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
        {/* Upcoming CIEs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming CIEs</h3>
          </div>
          <div className="p-6">
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : (
            <div className="space-y-4">
              {upcomingCIEs.map((cie) => (
                <div key={cie.id} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-900">{cie.title}</h4>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {cie.maxMarks} marks
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{cie.subject}</p>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{new Date(cie.scheduledDate).toLocaleDateString()}</span>
                    <span>{cie.venue}</span>
                    <span>{cie.duration} mins</span>
                  </div>
                </div>
              ))}
              {upcomingCIEs.length === 0 && (
                <p className="text-gray-500 text-center py-4">No upcoming CIEs scheduled</p>
              )}
            </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 gap-4">
              <button className="flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 hover:from-blue-100 hover:to-indigo-100 transition-all duration-200">
                <Calendar className="w-5 h-5 text-blue-600" />
                <div className="text-left">
                  <p className="font-medium text-gray-900">Schedule New CIE</p>
                  <p className="text-sm text-gray-600">Create and schedule assessments</p>
                </div>
              </button>
              
              <button className="flex items-center space-x-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200 hover:from-green-100 hover:to-emerald-100 transition-all duration-200">
                <BookOpen className="w-5 h-5 text-green-600" />
                <div className="text-left">
                  <p className="font-medium text-gray-900">Enter Marks</p>
                  <p className="text-sm text-gray-600">Record student performance</p>
                </div>
              </button>
              
              <button className="flex items-center space-x-3 p-4 bg-gradient-to-r from-purple-50 to-violet-50 rounded-lg border border-purple-200 hover:from-purple-100 hover:to-violet-100 transition-all duration-200">
                <Award className="w-5 h-5 text-purple-600" />
                <div className="text-left">
                  <p className="font-medium text-gray-900">View Analytics</p>
                  <p className="text-sm text-gray-600">Student performance insights</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;