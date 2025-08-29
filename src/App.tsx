import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './components/LoginPage';
import Layout from './components/Layout';
import LoadingSpinner from './components/common/LoadingSpinner';
import AdminDashboard from './components/dashboards/AdminDashboard';
import HODDashboard from './components/dashboards/HODDashboard';
import FacultyDashboard from './components/dashboards/FacultyDashboard';
import StudentDashboard from './components/dashboards/StudentDashboard';
import UserManagement from './components/management/UserManagement';
import CIEScheduling from './components/cie/CIEScheduling';
import MarksEntry from './components/marks/MarksEntry';

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();
  const [currentView, setCurrentView] = React.useState<string>('#dashboard');

  React.useEffect(() => {
    const handleHashChange = () => {
      setCurrentView(window.location.hash || '#dashboard');
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Set initial view

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <LoginPage />;
  }

  const renderContent = () => {
    switch (currentView) {
      case '#dashboard':
        switch (user.role) {
          case 'admin':
            return <AdminDashboard />;
          case 'hod':
            return <HODDashboard />;
          case 'faculty':
            return <FacultyDashboard />;
          case 'student':
            return <StudentDashboard />;
          default:
            return <div>Invalid role</div>;
        }
      case '#users':
        if (user.role === 'admin') {
          return <UserManagement />;
        }
        break;
      case '#cie-schedule':
        if (user.role === 'faculty') {
          return <CIEScheduling />;
        }
        break;
      case '#marks':
        if (user.role === 'faculty') {
          return <MarksEntry />;
        }
        break;
      default:
        return (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Feature Coming Soon</h2>
            <p className="text-gray-600">This feature is currently under development.</p>
          </div>
        );
    }
    
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Access Denied</h2>
        <p className="text-gray-600">You don't have permission to view this content.</p>
      </div>
    );
  };

  return (
    <Layout>
      {renderContent()}
    </Layout>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;