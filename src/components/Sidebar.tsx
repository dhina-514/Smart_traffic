import React from 'react';
import {
  LayoutDashboard,
  FileText,
  Video,
  Map,
  BarChart3,
  Settings,
  FileCheck,
  Brain
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { 
      id: 'ai-command', 
      label: 'AI Command Center', 
      icon: Brain,
      badge: 'AI',
      isNew: true
    },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'surveillance', label: 'Live Surveillance', icon: Video },
    { id: 'map', label: 'Traffic Map', icon: Map },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'logs', label: 'System Logs', icon: FileCheck },
  ];

  return (
    <div className="bg-white dark:bg-gray-900 w-64 min-h-screen border-r border-gray-200 dark:border-gray-700 flex flex-col">
      <div className="p-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
          TrafficAdmin
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Admin Dashboard</p>
      </div>

      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? item.id === 'ai-command'
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg transform scale-105'
                        : 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg transform scale-105'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400'
                  }`}
                >
                  <Icon className={`w-5 h-5 transition-transform duration-200 ${
                    isActive ? 'text-white' : 'group-hover:scale-110'
                  }`} />
                  <span className="font-medium flex-1">{item.label}</span>
                  
                  {/* AI Badge */}
                  {item.badge && (
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full transition-colors ${
                      isActive
                        ? 'bg-white bg-opacity-20 text-white'
                        : 'bg-purple-100 text-purple-800 dark:bg-purple-800 dark:text-purple-100'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                  
                  {/* Live indicator for AI when not active */}
                  {item.id === 'ai-command' && !isActive && (
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* AI Status Widget - Shows when AI Command is active */}
        {activeView === 'ai-command' && (
          <div className="mt-6 p-4 bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600 rounded-lg text-white shadow-lg">
            <div className="flex items-center space-x-2 mb-3">
              <Brain className="w-5 h-5" />
              <span className="font-semibold text-sm">AI System Status</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Processing:</span>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-300 font-medium">Active</span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-100">Confidence:</span>
                <span className="text-blue-300 font-medium">89%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-100">Recommendations:</span>
                <span className="text-yellow-300 font-medium">4 New</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-100">Last Update:</span>
                <span className="text-gray-200 font-medium">2m ago</span>
              </div>
            </div>
            
            {/* Mini progress bar */}
            <div className="mt-3 pt-2 border-t border-white border-opacity-20">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-blue-100">ML Processing</span>
                <span className="text-white font-medium">87%</span>
              </div>
              <div className="w-full bg-white bg-opacity-20 rounded-full h-1">
                <div className="bg-gradient-to-r from-green-400 to-blue-400 h-1 rounded-full animate-pulse" style={{width: '87%'}}></div>
              </div>
            </div>
          </div>
        )}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
        <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
};