import React from 'react';
import { AlertTriangle, X, MapPin, Clock } from 'lucide-react';
import { useEmergency } from '../contexts/EmergencyContext';

export const EmergencyAlert: React.FC = () => {
  const { activeEmergencies, showAlert, dismissAlert, resolveEmergency } = useEmergency();

  if (!showAlert || activeEmergencies.length === 0) {
    return null;
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-600';
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-orange-500';
      case 'low': return 'bg-yellow-500';
      default: return 'bg-red-500';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="bg-red-600 text-white p-4 rounded-t-lg flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-6 h-6 animate-pulse" />
            <h2 className="text-xl font-bold">EMERGENCY ALERT</h2>
          </div>
          <button
            onClick={dismissAlert}
            className="text-white hover:text-red-200 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {activeEmergencies.map((emergency) => (
            <div
              key={emergency.id}
              className="border border-red-200 dark:border-red-800 rounded-lg p-4 bg-red-50 dark:bg-red-900/20"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold text-white ${getSeverityColor(emergency.severity)}`}>
                    {emergency.severity.toUpperCase()}
                  </span>
                  <span className="text-sm font-semibold text-gray-600 dark:text-gray-300 capitalize">
                    {emergency.type.replace('_', ' ')}
                  </span>
                </div>
                <button
                  onClick={() => resolveEmergency(emergency.id)}
                  className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
                >
                  Mark Resolved
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-700 dark:text-gray-300">
                  <MapPin className="w-4 h-4" />
                  <span>{emergency.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-700 dark:text-gray-300">
                  <Clock className="w-4 h-4" />
                  <span>{emergency.timestamp.toLocaleString()}</span>
                </div>
                <p className="text-sm text-gray-800 dark:text-gray-200 mt-2">
                  {emergency.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-b-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
            Emergency services have been notified. Take immediate action if required.
          </p>
        </div>
      </div>
    </div>
  );
};