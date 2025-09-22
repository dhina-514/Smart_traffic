import React, { useState, useEffect } from 'react';
import { 
  Users, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  TrendingUp,
  MapPin,
  Activity
} from 'lucide-react';
import { useEmergency } from '../contexts/EmergencyContext';
import { useNotification } from '../contexts/NotificationContext';
import { useLog } from '../contexts/LogContext';
import { useAuth } from '../contexts/AuthContext';

interface SystemStats {
  totalIntersections: number;
  activeEmergencies: number;
  resolvedToday: number;
  avgResponseTime: string;
  vehiclesTracked: number;
  systemUptime: string;
}

export const Dashboard: React.FC = () => {
  const { activeEmergencies } = useEmergency();
  const { addNotification } = useNotification();
  const { addLog } = useLog();
  const { user } = useAuth();
  const [aiMode, setAiMode] = useState(true);
  const [showModeConfirm, setShowModeConfirm] = useState(false);
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false);
  const [showAutoAlert, setShowAutoAlert] = useState(false);
  const [alertTimer, setAlertTimer] = useState(120);
  const [stats, setStats] = useState<SystemStats>({
    totalIntersections: 245,
    activeEmergencies: 0,
    resolvedToday: 12,
    avgResponseTime: '3.2 min',
    vehiclesTracked: 1847,
    systemUptime: '99.8%'
  });

  useEffect(() => {
    setStats(prev => ({
      ...prev,
      activeEmergencies: activeEmergencies.length
    }));
  }, [activeEmergencies]);

  // Timer for alerts
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if ((showEmergencyAlert || showAutoAlert) && alertTimer > 0) {
      interval = setInterval(() => {
        setAlertTimer(prev => {
          if (prev <= 1) {
            setShowEmergencyAlert(false);
            setShowAutoAlert(false);
            return 120;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [showEmergencyAlert, showAutoAlert, alertTimer]);

  const handleModeToggle = () => {
    setShowModeConfirm(true);
  };

  const confirmModeChange = () => {
    const newMode = !aiMode;
    setAiMode(newMode);
    setShowModeConfirm(false);
    
    // Show alerts based on mode switch
    if (!newMode) { // Switching to Manual
      setShowEmergencyAlert(true);
      setShowAutoAlert(false);
      setAlertTimer(120);
    } else { // Switching to AI/Auto
      setShowAutoAlert(true);
      setShowEmergencyAlert(false);
      setAlertTimer(120);
    }
    
    // Add notification
    addNotification({
      type: 'success',
      title: 'Mode switched successfully',
      message: `Traffic control changed to ${newMode ? 'AI' : 'Manual'} mode`
    });
    
    // Add log entry
    if (user) {
      addLog({
        userId: user.id,
        username: user.username,
        action: 'mode_change',
        details: `Traffic control mode changed from ${aiMode ? 'AI' : 'Manual'} to ${newMode ? 'AI' : 'Manual'}`,
        previousValue: aiMode ? 'AI' : 'Manual',
        newValue: newMode ? 'AI' : 'Manual'
      });
    }
  };

  const recentActivities = [
    { id: '1', type: 'emergency', message: 'Accident reported at MG Road Junction', time: '2 mins ago', status: 'active' },
    { id: '2', type: 'resolved', message: 'Traffic jam cleared at Connaught Place', time: '15 mins ago', status: 'resolved' },
    { id: '3', type: 'system', message: 'AI traffic optimization activated', time: '1 hour ago', status: 'info' },
    { id: '4', type: 'maintenance', message: 'Camera maintenance completed at Park Street', time: '2 hours ago', status: 'success' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Auto Mode Alert - appears when switching to AI mode */}
      {showAutoAlert && (
        <div className="bg-green-600 text-white p-6 rounded-lg shadow-lg border-2 border-green-700 mb-6">
          <div className="flex items-center justify-center mb-4">
            <CheckCircle className="w-8 h-8 mr-3" />
            <h2 className="text-2xl font-bold">AI MODE ACTIVE</h2>
          </div>
          
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center space-x-2">
              <span className="text-lg font-semibold">ALL TRAFFIC SIGNALS: AI OPTIMIZED</span>
              <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            
            <div className="text-xl font-bold">
              Time Remaining: {alertTimer} seconds
            </div>
            
            <div className="text-sm bg-green-700 p-3 rounded">
              Smart optimization enabled • Dynamic traffic flow • All intersections AI controlled
            </div>
            
            <button
              onClick={() => setShowAutoAlert(false)}
              className="mt-4 bg-white text-green-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Acknowledge Alert
            </button>
          </div>
        </div>
      )}

      {/* Emergency Alert - appears when switching to manual mode */}
      {showEmergencyAlert && (
        <div className="bg-red-600 text-white p-6 rounded-lg shadow-lg border-2 border-red-700 mb-6">
          <div className="flex items-center justify-center mb-4">
            <AlertTriangle className="w-8 h-8 mr-3" />
            <h2 className="text-2xl font-bold">MANUAL MODE ACTIVE</h2>
          </div>
          
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center space-x-2">
              <span className="text-lg font-semibold">ALL TRAFFIC SIGNALS: MANUAL CONTROL</span>
              <div className="w-4 h-4 bg-red-400 rounded-full animate-pulse"></div>
            </div>
            
            <div className="text-xl font-bold">
              Time Remaining: {alertTimer} seconds
            </div>
            
            <div className="text-sm bg-red-700 p-3 rounded">
              AI optimization disabled • Manual override active • All intersections require operator control
            </div>
            
            <button
              onClick={() => setShowEmergencyAlert(false)}
              className="mt-4 bg-white text-red-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Acknowledge Alert
            </button>
          </div>
        </div>
      )}

      {/* Header with AI/Manual Toggle */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Traffic Control Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Real-time monitoring and management system</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <span className={`text-sm font-medium ${aiMode ? 'text-gray-500 dark:text-gray-400' : 'text-blue-600 dark:text-blue-400'}`}>
            Manual
          </span>
          <button
            onClick={handleModeToggle}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              aiMode ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                aiMode ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className={`text-sm font-medium ${aiMode ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>
            AI Mode
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Intersections</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalIntersections}</p>
            </div>
            <MapPin className="w-8 h-8 text-blue-600" />
          </div>
          <div className="mt-2 flex items-center">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-sm text-green-600">+2.5% from last month</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Emergencies</p>
              <p className="text-2xl font-bold text-red-600">{stats.activeEmergencies}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <div className="mt-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Requires immediate attention</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Resolved Today</p>
              <p className="text-2xl font-bold text-green-600">{stats.resolvedToday}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <div className="mt-2 flex items-center">
            <Clock className="w-4 h-4 text-blue-500 mr-1" />
            <span className="text-sm text-blue-600">Avg: {stats.avgResponseTime}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Vehicles Tracked</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.vehiclesTracked.toLocaleString()}</p>
            </div>
            <Users className="w-8 h-8 text-purple-600" />
          </div>
          <div className="mt-2">
            <span className="text-sm text-purple-600">Live count</span>
          </div>
        </div>
      </div>

      {/* System Status and Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Status */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-green-600" />
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">System Status</h2>
            </div>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">System Uptime</span>
              <span className="text-sm font-semibold text-green-600">{stats.systemUptime}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">AI Processing</span>
              <span className={`text-sm font-semibold ${aiMode ? 'text-green-600' : 'text-gray-500'}`}>
                {aiMode ? 'Active' : 'Standby'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Camera Network</span>
              <span className="text-sm font-semibold text-green-600">98% Online</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Response Time</span>
              <span className="text-sm font-semibold text-blue-600">{stats.avgResponseTime}</span>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Recent Activities</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.status === 'active' ? 'bg-red-500' :
                    activity.status === 'resolved' ? 'bg-green-500' :
                    activity.status === 'success' ? 'bg-blue-500' :
                    'bg-gray-400'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm text-gray-900 dark:text-white">{activity.message}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mode Confirmation Modal */}
      {showModeConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              Confirm Mode Change
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Are you sure you want to switch to {aiMode ? 'Manual' : 'AI'} mode? This will affect traffic control across all monitored intersections.
            </p>
            <div className="flex space-x-4">
              <button
                onClick={confirmModeChange}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Confirm
              </button>
              <button
                onClick={() => setShowModeConfirm(false)}
                className="flex-1 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};