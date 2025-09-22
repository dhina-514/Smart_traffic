import React, { useState } from 'react';
import { User, Phone } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Header: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showEmergencyNumbers, setShowEmergencyNumbers] = useState(false);

  const emergencyNumbers = [
    { number: '100', label: 'Police Emergency' },
    { number: '101', label: 'Fire Brigade' },
    { number: '102', label: 'Ambulance' },
    { number: '103', label: 'Traffic Police' },
    { number: '106', label: 'Smart Emergency'},
    { number: '108', label: 'Disaster Management' },
    { number: '183', label: 'Emergency Numbers' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 shadow-lg border-b border-gray-200 dark:border-gray-700">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16">
          {/* Left side content */}
          <div className="flex items-center space-x-8">
            <div className="flex-shrink-0">
              {/* Add your logo or brand here if needed */}
            </div>
          </div>

          {/* Spacer to push content to the right */}
          <div className="flex-1"></div>

          {/* Right side - Emergency Numbers and Admin user menu */}
          {isAuthenticated && (
            <div className="flex items-center space-x-3">
              {/* Emergency Numbers Button */}
              <div className="relative">
                <button
                  onClick={() => setShowEmergencyNumbers(!showEmergencyNumbers)}
                  className="flex items-center space-x-2 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300 px-3 py-2 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/40 transition-colors border border-red-200 dark:border-red-800"
                  title="Emergency Numbers"
                >
                  <Phone className="w-4 h-4" />
                  <span className="text-sm font-medium">Emergency</span>
                </button>

                {showEmergencyNumbers && (
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10">
                    <div className="p-4">
                      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 border-b border-gray-200 dark:border-gray-600 pb-2">
                        Emergency Numbers
                      </h3>
                      <div className="space-y-2">
                        {emergencyNumbers.map((emergency, index) => (
                          <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded">
                            <span className="text-sm text-gray-600 dark:text-gray-300">{emergency.label}</span>
                            <a 
                              href={`tel:${emergency.number}`}
                              className="text-lg font-bold text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200"
                            >
                              {emergency.number}
                            </a>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 pt-2 border-t border-gray-200 dark:border-gray-600">
                        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                          Click on numbers to dial
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Admin User Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm font-medium">{user?.username}</span>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10">
                    <div className="p-2">
                      <button
                        onClick={logout}
                        className="w-full text-left px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};