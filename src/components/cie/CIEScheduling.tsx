import React, { useState, useEffect } from 'react';
import { Plus, Calendar, Clock, MapPin, FileText } from 'lucide-react';
import { apiService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { CIE } from '../../types';

const CIEScheduling: React.FC = () => {
  const { user } = useAuth();
  const [cies, setCies] = useState<CIE[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  
  useEffect(() => {
    const fetchCIEs = async () => {
      try {
        const ciesData = await apiService.getCIEs();
        setCies(ciesData.filter((cie: CIE) => cie.facultyId === user?.id));
      } catch (error) {
        console.error('Error fetching CIEs:', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchCIEs();
  }, [user]);

  const [newCIE, setNewCIE] = useState({
    title: '',
    subject: '',
    scheduledDate: '',
    duration: 60,
    maxMarks: 25,
    venue: '',
    instructions: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Get user's department ID from departments list
      const departments = await apiService.getDepartments();
      const userDepartment = departments.find((dept: any) => dept.name === user?.department);
      
      const cieData = {
        ...newCIE,
        departmentId: userDepartment?.id || 1,
        scheduledDate: new Date(newCIE.scheduledDate).toISOString()
      };
      
      await apiService.createCIE(cieData);
      
      // Refresh CIEs list
      const ciesData = await apiService.getCIEs();
      setCies(ciesData.filter((cie: CIE) => cie.facultyId === user?.id));
      
      setShowAddModal(false);
      setNewCIE({
        title: '',
        subject: '',
        scheduledDate: '',
        duration: 60,
        maxMarks: 25,
        venue: '',
        instructions: ''
      });
    } catch (error) {
      console.error('Error creating CIE:', error);
      alert('Failed to schedule CIE. Please try again.');
    }
  };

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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : cies.length === 0 ? (
          <div className="col-span-full text-center py-8 text-gray-500">
            No CIEs scheduled yet
          </div>
        ) : (
          cies.map((cie) => {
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
          );
          })
        )}
      </div>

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