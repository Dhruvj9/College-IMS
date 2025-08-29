import React, { useState, useEffect } from 'react';
import { Plus, Calendar, Clock, MapPin, FileText } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { apiService } from '../../services/api';
import { CIE, Department } from '../../types';

const CIEScheduling: React.FC = () => {
  const { user } = useAuth();
  const [showAddModal, setShowAddModal] = useState(false);
  const [cies, setCies] = useState<CIE[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);

  const [newCIE, setNewCIE] = useState({
    title: '',
    subject: '',
    departmentId: '',
    scheduledDate: '',
    duration: 60,
    maxMarks: 25,
    venue: '',
    instructions: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      console.log('Fetching data...');
      
      // Always fetch departments (public endpoint)
      const departmentsResponse = await apiService.getDepartments();
      console.log('Departments response:', departmentsResponse);
      setDepartments(departmentsResponse.departments || []);
      
      // Only fetch CIEs if user is authenticated
      const token = localStorage.getItem('token');
      if (token) {
        const ciesResponse = await apiService.getCIEs();
        console.log('CIEs response:', ciesResponse);
        setCies(ciesResponse.cies || []);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
      // Fallback to mock departments if API fails
      setDepartments([
        { id: '1', name: 'Computer Science', code: 'CS', hodId: '2', createdAt: '2024-01-01' },
        { id: '2', name: 'Mechanical Engineering', code: 'ME', hodId: '3', createdAt: '2024-01-01' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const cieData = {
        ...newCIE,
        scheduledDate: new Date(newCIE.scheduledDate).toISOString()
      };
      
      await apiService.createCIE(cieData);
      await fetchData(); // Refresh the list
      setShowAddModal(false);
      setNewCIE({
        title: '',
        subject: '',
        departmentId: '',
        scheduledDate: '',
        duration: 60,
        maxMarks: 25,
        venue: '',
        instructions: ''
      });
    } catch (error) {
      console.error('Failed to create CIE:', error);
      alert('Failed to create CIE. Please try again.');
    }
  };

  // Show login prompt if not authenticated
  if (!user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Authentication Required</h2>
          <p className="text-gray-600">Please log in to access CIE scheduling.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">CIE Scheduling</h1>
          <p className="text-gray-600">Schedule and manage continuous internal evaluations</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule CIE</span>
        </button>
      </div>

      {/* CIEs Grid */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cies.map((cie) => {
          const isUpcoming = new Date(cie.scheduledDate) > new Date();
          return (
            <div key={cie.id} className={`bg-white rounded-xl shadow-sm border-2 ${isUpcoming ? 'border-blue-200' : 'border-gray-200'} p-6 hover:shadow-md transition-all duration-200`}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{cie.title}</h3>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  isUpcoming ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {isUpcoming ? 'Upcoming' : 'Completed'}
                </span>
              </div>
              
              <p className="text-gray-600 mb-4">{cie.subject}</p>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(cie.scheduledDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{cie.duration} minutes</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{cie.venue}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <FileText className="w-4 h-4" />
                  <span>{cie.maxMarks} marks</span>
                </div>
              </div>
              
              {cie.instructions && (
                <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-sm text-yellow-800">{cie.instructions}</p>
                </div>
              )}
            </div>
          );})}
        </div>
      )}

      {/* Add CIE Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-screen overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Schedule New CIE</h3>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  required
                  value={newCIE.title}
                  onChange={(e) => setNewCIE({...newCIE, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Mid-Term Examination"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  required
                  value={newCIE.subject}
                  onChange={(e) => setNewCIE({...newCIE, subject: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Database Management Systems"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <select
                  required
                  value={newCIE.departmentId}
                  onChange={(e) => setNewCIE({...newCIE, departmentId: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Department ({departments.length} available)</option>
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                  ))}
                </select>
                {departments.length === 0 && (
                  <p className="text-sm text-red-600 mt-1">No departments loaded. Check console for errors.</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date & Time</label>
                <input
                  type="datetime-local"
                  required
                  value={newCIE.scheduledDate}
                  onChange={(e) => setNewCIE({...newCIE, scheduledDate: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration (mins)</label>
                  <input
                    type="number"
                    required
                    value={newCIE.duration}
                    onChange={(e) => setNewCIE({...newCIE, duration: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Max Marks</label>
                  <input
                    type="number"
                    required
                    value={newCIE.maxMarks}
                    onChange={(e) => setNewCIE({...newCIE, maxMarks: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Venue</label>
                <input
                  type="text"
                  required
                  value={newCIE.venue}
                  onChange={(e) => setNewCIE({...newCIE, venue: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Room 101"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Instructions</label>
                <textarea
                  value={newCIE.instructions}
                  onChange={(e) => setNewCIE({...newCIE, instructions: e.target.value})}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Special instructions for students..."
                />
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Schedule CIE
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CIEScheduling;