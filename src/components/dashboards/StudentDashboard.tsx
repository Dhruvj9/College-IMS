import React, { useState, useEffect } from 'react';
import { Calendar, Award, BookOpen, Clock } from 'lucide-react';
import { apiService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { CIE, Mark } from '../../types';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [cies, setCies] = useState<CIE[]>([]);
  const [marks, setMarks] = useState<Mark[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ciesData, marksData] = await Promise.all([
          apiService.getCIEs(),
          user?.id ? apiService.getMarks(user.id) : Promise.resolve([])
        ]);
        setCies(ciesData);
        setMarks(marksData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchData();
  }, [user]);
  
  const departmentCIEs = cies.filter(c => {
    // Show CIEs from faculty in the same department
    return true; // For now show all CIEs, can be filtered by department later
  });
  const upcomingCIEs = departmentCIEs.filter(c => new Date(c.scheduledDate) > new Date());
  const averagePercentage = marks.length > 0 
    ? Math.round(marks.reduce((sum, mark) => sum + mark.percentage, 0) / marks.length)
    : 0;

  const stats = [
    {
      label: 'Upcoming Exams',
      value: upcomingCIEs.length.toString(),
      icon: Calendar,
      color: 'bg-blue-500'
    },
    {
      label: 'Completed CIEs',
      value: marks.length.toString(),
      icon: Award,
      color: 'bg-green-500'
    },
    {
      label: 'Average Score',
      value: `${averagePercentage}%`,
      icon: BookOpen,
      color: 'bg-purple-500'
    },
    {
      label: 'Current CGPA',
      value: '8.4',
      icon: Clock,
      color: 'bg-amber-500'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
        <p className="text-gray-600">Track your academic progress and upcoming assessments</p>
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
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Exams</h3>
          </div>
          <div className="p-6">
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : (
            <div className="space-y-4">
              {upcomingCIEs.map((cie) => {
                return (
                  <div key={cie.id} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-gray-900">{cie.title}</h4>
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {cie.maxMarks} marks
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{cie.subject}</p>
                    <p className="text-xs text-gray-500 mb-2">Faculty ID: {cie.facultyId}</p>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>{new Date(cie.scheduledDate).toLocaleDateString()}</span>
                      <span>{cie.venue}</span>
                      <span>{cie.duration} mins</span>
                    </div>
                  </div>
                );
              })}
              {upcomingCIEs.length === 0 && (
                <p className="text-gray-500 text-center py-4">No upcoming exams</p>
              )}
            </div>
            )}
          </div>
        </div>

        {/* Recent Marks */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Results</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {marks.map((mark) => {
                const cie = cies.find(c => c.id === mark.cieId);
                return (
                  <div key={mark.id} className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-gray-900">{cie?.title}</h4>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        mark.percentage >= 85 ? 'bg-green-100 text-green-800' :
                        mark.percentage >= 70 ? 'bg-blue-100 text-blue-800' :
                        mark.percentage >= 50 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {mark.grade}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{cie?.subject}</p>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Score: {mark.marksObtained}/{mark.maxMarks}</span>
                      <span>{mark.percentage}%</span>
                      <span>By: {mark.enteredBy}</span>
                    </div>
                  </div>
                );
              })}
              {marks.length === 0 && (
                <p className="text-gray-500 text-center py-4">No results available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;