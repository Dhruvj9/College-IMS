import React, { useState, useEffect } from 'react';
import { Save, Edit, CheckCircle } from 'lucide-react';
import { apiService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { CIE, User, Mark } from '../../types';

const MarksEntry: React.FC = () => {
  const { user } = useAuth();
  const [cies, setCies] = useState<CIE[]>([]);
  const [students, setStudents] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCIE, setSelectedCIE] = useState<string>('');
  const [marks, setMarks] = useState<Record<string, number>>({});
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ciesData, usersData] = await Promise.all([
          apiService.getCIEs(),
          apiService.getUsers()
        ]);
        setCies(ciesData.filter((cie: CIE) => cie.facultyId === user?.id));
        setStudents(usersData.filter((u: User) => u.role === 'student' && u.department === user?.department));
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchData();
  }, [user]);
  
  const selectedCIEData = cies.find(cie => cie.id === selectedCIE);

  const getGrade = (percentage: number): string => {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B+';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C';
    return 'F';
  };

  const handleMarkChange = (studentId: string, mark: number) => {
    setMarks(prev => ({ ...prev, [studentId]: mark }));
  };

  const handleSaveMarks = () => {
    if (!selectedCIEData) return;
    
    // Here you would normally save to your backend
    console.log('Saving marks for CIE:', selectedCIE, marks);
    
    // Show success message
    alert('Marks saved successfully!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Marks Entry</h1>
        <p className="text-gray-600">Enter and manage student marks for your CIEs</p>
      </div>

      {/* CIE Selection */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select CIE to Enter Marks
        </label>
        <select
          value={selectedCIE}
          onChange={(e) => setSelectedCIE(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Choose a CIE...</option>
          {cies.map((cie) => (
            <option key={cie.id} value={cie.id}>
              {cie.title} - {cie.subject} ({new Date(cie.scheduledDate).toLocaleDateString()})
            </option>
          ))}
        </select>
      </div>

      {selectedCIEData && (
        <>
          {/* CIE Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">CIE Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-gray-600">Title: {selectedCIEData.title}</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-gray-600">Subject: {selectedCIEData.subject}</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-gray-600">Max Marks: {selectedCIEData.maxMarks}</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-gray-600">Duration: {selectedCIEData.duration} mins</span>
              </div>
            </div>
          </div>

          {/* Marks Entry Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Enter Student Marks</h3>
              <button
                onClick={handleSaveMarks}
                className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200"
              >
                <Save className="w-4 h-4" />
                <span>Save All Marks</span>
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Student
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Student ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Marks Obtained
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Percentage
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Grade
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {students.map((student) => {
                    const existingMark = null; // Will be fetched from API when needed
                    const currentMark = marks[student.id] ?? existingMark?.marksObtained ?? 0;
                    const percentage = selectedCIEData ? Math.round((currentMark / selectedCIEData.maxMarks) * 100) : 0;
                    const grade = getGrade(percentage);
                    
                    return (
                      <tr key={student.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{student.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-600">{student.studentId}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="number"
                            min="0"
                            max={selectedCIEData.maxMarks}
                            value={currentMark}
                            onChange={(e) => handleMarkChange(student.id, parseInt(e.target.value) || 0)}
                            className="w-20 px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          <span className="ml-2 text-sm text-gray-500">/ {selectedCIEData.maxMarks}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-medium text-gray-900">{percentage}%</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            percentage >= 80 ? 'bg-green-100 text-green-800' :
                            percentage >= 60 ? 'bg-blue-100 text-blue-800' :
                            percentage >= 50 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {grade}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MarksEntry;