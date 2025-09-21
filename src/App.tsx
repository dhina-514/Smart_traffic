import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { EmergencyProvider } from './contexts/EmergencyContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { LogProvider } from './contexts/LogContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Reports } from './components/Reports';
import { LiveSurveillance } from './components/LiveSurveillance';
import { TrafficMap } from './components/TrafficMap';
import { Analytics } from './components/Analytics';
import { Logs } from './components/Logs';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { EmergencyAlert } from './components/EmergencyAlert';
import { NotificationToast } from './components/NotificationToast';

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [activeView, setActiveView] = useState('dashboard');
  const [showAuth, setShowAuth] = useState(false);

  // Listen for hash changes to handle login navigation
  React.useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#login') {
        setShowAuth(true);
      }
    };
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'reports':
        return <Reports />;
      case 'surveillance':
        return <LiveSurveillance />;
      case 'map':
        return <TrafficMap />;
      case 'analytics':
        return <Analytics />;
      case 'logs':
        return <Logs />;
      default:
        return <Dashboard />;
    }
  };

  if (!isAuthenticated && showAuth) {
    return (
      <div className="pt-16">
        <Header />
        <AuthPage />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="pt-16">
        <Header />
        <LandingPage onLogin={() => setShowAuth(true)} />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 pt-16">
      <Header />
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <main className="flex-1 overflow-hidden">
        {renderView()}
      </main>
      <EmergencyAlert />
      <NotificationToast />
    </div>
  );
};

function App() {
  return (
    <Router>
      <ThemeProvider>
        <NotificationProvider>
          <LogProvider>
            <AuthProvider>
              <EmergencyProvider>
                <AppContent />
              </EmergencyProvider>
            </AuthProvider>
          </LogProvider>
        </NotificationProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;