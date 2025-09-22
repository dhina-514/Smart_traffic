import React, { useState, useEffect, useMemo } from 'react';
import { 
  Download, 
  Filter, 
  Search, 
  Calendar, 
  User, 
  Activity,
  RefreshCw,
  Clock,
  MapPin,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Shield,
  Settings,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Database,
  FileText,
  Users,
  Bell
} from 'lucide-react';

const SystemLogs = () => {
  const [logs, setLogs] = useState([]);
  const [filterAction, setFilterAction] = useState('all');
  const [filterUser, setFilterUser] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedLog, setSelectedLog] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('timestamp');
  const [sortOrder, setSortOrder] = useState('desc');
  const [realTimeUpdate, setRealTimeUpdate] = useState(true);
  const logsPerPage = 20;

  // Sample log data with realistic traffic management activities
  const sampleLogs = [
    {
      id: 'LOG001',
      timestamp: new Date('2025-01-21T10:15:22Z'),
      username: 'admin',
      action: 'login',
      details: 'Admin user logged in successfully from dashboard',
      location: 'Main Control Center',
      ipAddress: '192.168.1.100',
      severity: 'info',
      category: 'authentication'
    },
    {
      id: 'LOG002', 
      timestamp: new Date('2025-01-21T10:16:45Z'),
      username: 'admin',
      action: 'traffic_light_change',
      details: 'Changed traffic signal timing at MG Road Junction',
      location: 'MG Road Junction',
      previousValue: 'Green: 45s, Yellow: 5s, Red: 30s',
      newValue: 'Green: 60s, Yellow: 5s, Red: 25s',
      severity: 'medium',
      category: 'traffic_control'
    },
    {
      id: 'LOG003',
      timestamp: new Date('2025-01-21T10:18:12Z'),
      username: 'operator1',
      action: 'emergency_handled',
      details: 'Emergency vehicle priority activated on Route 15',
      location: 'Highway Route 15',
      severity: 'high',
      category: 'emergency',
      emergencyType: 'ambulance'
    },
    {
      id: 'LOG004',
      timestamp: new Date('2025-01-21T10:20:33Z'),
      username: 'admin',
      action: 'mode_change',
      details: 'Switched from Manual to AI-Assisted mode',
      location: 'Central Control',
      previousValue: 'Manual Control',
      newValue: 'AI-Assisted Mode',
      severity: 'medium',
      category: 'system'
    },
    {
      id: 'LOG005',
      timestamp: new Date('2025-01-21T10:22:08Z'),
      username: 'operator2',
      action: 'schedule_change',
      details: 'Updated peak hour schedule for downtown area',
      location: 'Downtown Control Zone',
      previousValue: 'Peak: 8-10 AM, 5-7 PM',
      newValue: 'Peak: 7:30-10 AM, 4:30-7:30 PM',
      severity: 'medium',
      category: 'scheduling'
    },
    {
      id: 'LOG006',
      timestamp: new Date('2025-01-21T10:25:17Z'),
      username: 'system',
      action: 'alert_generated',
      details: 'High traffic congestion detected at Central Plaza',
      location: 'Central Plaza',
      severity: 'high',
      category: 'alert',
      alertType: 'congestion'
    },
    {
      id: 'LOG007',
      timestamp: new Date('2025-01-21T10:27:44Z'),
      username: 'operator1',
      action: 'violation_processed',
      details: 'Processed speed violation case #V1001',
      location: 'Marine Drive',
      severity: 'low',
      category: 'violation',
      violationType: 'speed'
    },
    {
      id: 'LOG008',
      timestamp: new Date('2025-01-21T10:30:55Z'),
      username: 'admin',
      action: 'user_management',
      details: 'Created new operator account: operator3',
      location: 'Admin Panel',
      severity: 'medium',
      category: 'user_management'
    }
  ];

  // Initialize logs
  useEffect(() => {
    setLogs(sampleLogs);
  }, []);

  // Real-time log simulation
  useEffect(() => {
    if (!realTimeUpdate) return;

    const interval = setInterval(() => {
      if (Math.random() < 0.3) { // 30% chance every 10 seconds
        generateNewLog();
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [realTimeUpdate, logs.length]);

  const generateNewLog = () => {
    const actions = ['traffic_light_change', 'emergency_handled', 'mode_change', 'alert_generated', 'schedule_change'];
    const users = ['admin', 'operator1', 'operator2', 'system'];
    const locations = ['MG Road Junction', 'Central Plaza', 'Highway Route 15', 'Marine Drive', 'Park Street'];
    const severities = ['low', 'medium', 'high'];

    const action = actions[Math.floor(Math.random() * actions.length)];
    const newLog = {
      id: `LOG${String(Date.now()).slice(-6)}`,
      timestamp: new Date(),
      username: users[Math.floor(Math.random() * users.length)],
      action,
      details: `Automated ${action.replace('_', ' ')} at ${locations[Math.floor(Math.random() * locations.length)]}`,
      location: locations[Math.floor(Math.random() * locations.length)],
      severity: severities[Math.floor(Math.random() * severities.length)],
      category: 'system'
    };

    setLogs(prev => [newLog, ...prev]);
  };

  // Enhanced filtering and search
  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      const matchesAction = filterAction === 'all' || log.action === filterAction;
      const matchesUser = filterUser === 'all' || log.username === filterUser;
      const matchesSearch = searchTerm === '' || 
        log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (log.location && log.location.toLowerCase().includes(searchTerm.toLowerCase()));
      
      let matchesDate = true;
      if (dateRange.start && dateRange.end) {
        const logDate = log.timestamp.toISOString().split('T')[0];
        matchesDate = logDate >= dateRange.start && logDate <= dateRange.end;
      }
      
      return matchesAction && matchesUser && matchesSearch && matchesDate;
    }).sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];
      const multiplier = sortOrder === 'asc' ? 1 : -1;
      
      if (sortBy === 'timestamp') {
        return (new Date(aValue).getTime() - new Date(bValue).getTime()) * multiplier;
      }
      return (aValue > bValue ? 1 : -1) * multiplier;
    });
  }, [logs, filterAction, filterUser, searchTerm, dateRange, sortBy, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredLogs.length / logsPerPage);
  const startIndex = (currentPage - 1) * logsPerPage;
  const paginatedLogs = filteredLogs.slice(startIndex, startIndex + logsPerPage);

  // Analytics
  const analytics = useMemo(() => {
    const today = new Date().toDateString();
    const todayLogs = logs.filter(log => log.timestamp.toDateString() === today);
    const uniqueUsers = [...new Set(logs.map(log => log.username))];
    const highSeverityCount = logs.filter(log => log.severity === 'high').length;
    
    return {
      totalLogs: logs.length,
      todayLogs: todayLogs.length,
      uniqueUsers: uniqueUsers.length,
      highSeverity: highSeverityCount,
      filteredResults: filteredLogs.length
    };
  }, [logs, filteredLogs.length]);

  // Utility functions
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getActionColor = (action) => {
    switch (action) {
      case 'login': return 'text-green-600 bg-green-50';
      case 'logout': return 'text-gray-600 bg-gray-50';
      case 'emergency_handled': return 'text-red-600 bg-red-50';
      case 'traffic_light_change': return 'text-blue-600 bg-blue-50';
      case 'mode_change': return 'text-purple-600 bg-purple-50';
      case 'schedule_change': return 'text-orange-600 bg-orange-50';
      case 'alert_generated': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getActionIcon = (action) => {
    switch (action) {
      case 'login': return <User className="w-4 h-4" />;
      case 'logout': return <User className="w-4 h-4" />;
      case 'emergency_handled': return <AlertCircle className="w-4 h-4" />;
      case 'traffic_light_change': return <Activity className="w-4 h-4" />;
      case 'mode_change': return <Settings className="w-4 h-4" />;
      case 'schedule_change': return <Calendar className="w-4 h-4" />;
      case 'alert_generated': return <Bell className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const exportLogs = (format) => {
    setIsLoading(true);
    setTimeout(() => {
      if (format === 'csv') {
        const csvContent = 'ID,Timestamp,User,Action,Details,Location,Severity\n' +
          filteredLogs.map(log => 
            `${log.id},"${log.timestamp.toISOString()}",${log.username},${log.action},"${log.details}","${log.location || ''}",${log.severity}`
          ).join('\n');
        
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `system-logs-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
      setIsLoading(false);
    }, 1000);
  };

  const refreshLogs = () => {
    setIsLoading(true);
    setTimeout(() => {
      generateNewLog();
      setIsLoading(false);
    }, 1000);
  };

  const formatTimeAgo = (date) => {
    const minutes = Math.floor((new Date().getTime() - date.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">System Logs</h1>
              <p className="text-sm text-gray-600 mt-1">Complete audit trail of system activities</p>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-600">Real-time Updates:</label>
                <button
                  onClick={() => setRealTimeUpdate(!realTimeUpdate)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    realTimeUpdate ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    realTimeUpdate ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </div>
              
              <button
                onClick={refreshLogs}
                disabled={isLoading}
                className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
              
              <button
                onClick={() => exportLogs('csv')}
                disabled={isLoading}
                className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                <span>Export CSV</span>
              </button>
              
              <button
                onClick={() => exportLogs('pdf')}
                disabled={isLoading}
                className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                <span>Export PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Analytics Cards */}
        <div className="grid grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Logs</p>
                <p className="text-3xl font-bold text-gray-900">{analytics.totalLogs}</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">Live tracking</span>
                </div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <Database className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Filtered Results</p>
                <p className="text-3xl font-bold text-gray-900">{analytics.filteredResults}</p>
                <div className="flex items-center mt-2">
                  <Filter className="w-4 h-4 text-blue-600 mr-1" />
                  <span className="text-sm text-blue-600">Current view</span>
                </div>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <Filter className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Users</p>
                <p className="text-3xl font-bold text-gray-900">{analytics.uniqueUsers}</p>
                <div className="flex items-center mt-2">
                  <Users className="w-4 h-4 text-purple-600 mr-1" />
                  <span className="text-sm text-purple-600">Online now</span>
                </div>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Today's Logs</p>
                <p className="text-3xl font-bold text-gray-900">{analytics.todayLogs}</p>
                <div className="flex items-center mt-2">
                  <Clock className="w-4 h-4 text-orange-600 mr-1" />
                  <span className="text-sm text-orange-600">Last 24h</span>
                </div>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <Calendar className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">High Priority</p>
                <p className="text-3xl font-bold text-gray-900">{analytics.highSeverity}</p>
                <div className="flex items-center mt-2">
                  <AlertCircle className="w-4 h-4 text-red-600 mr-1" />
                  <span className="text-sm text-red-600">Requires attention</span>
                </div>
              </div>
              <div className="p-3 bg-red-50 rounded-lg">
                <Shield className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search logs, users, or locations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80"
                  />
                </div>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Filter className="w-4 h-4" />
                  <span>Advanced Filters</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                </button>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-sm text-gray-600">
                  Showing {startIndex + 1}-{Math.min(startIndex + logsPerPage, filteredLogs.length)} of {filteredLogs.length} logs
                </div>
              </div>
            </div>

            {showFilters && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <div className="grid grid-cols-5 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Action Type</label>
                    <select
                      value={filterAction}
                      onChange={(e) => setFilterAction(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="all">All Actions</option>
                      <option value="login">Login</option>
                      <option value="logout">Logout</option>
                      <option value="traffic_light_change">Traffic Control</option>
                      <option value="emergency_handled">Emergency</option>
                      <option value="mode_change">System Mode</option>
                      <option value="schedule_change">Schedule</option>
                      <option value="alert_generated">Alerts</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">User</label>
                    <select
                      value={filterUser}
                      onChange={(e) => setFilterUser(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="all">All Users</option>
                      {[...new Set(logs.map(log => log.username))].map(username => (
                        <option key={username} value={username}>{username}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                    <input
                      type="date"
                      value={dateRange.start}
                      onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                    <input
                      type="date"
                      value={dateRange.end}
                      onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div className="flex items-end">
                    <button
                      onClick={() => {
                        setFilterAction('all');
                        setFilterUser('all');
                        setSearchTerm('');
                        setDateRange({ start: '', end: '' });
                      }}
                      className="w-full px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Clear All
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Logs Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <button
                      onClick={() => {
                        setSortBy('timestamp');
                        setSortOrder(sortBy === 'timestamp' && sortOrder === 'desc' ? 'asc' : 'desc');
                      }}
                      className="flex items-center space-x-1 hover:text-gray-700"
                    >
                      <span>Timestamp</span>
                      {sortBy === 'timestamp' && (
                        <ChevronDown className={`w-3 h-3 ${sortOrder === 'asc' ? 'rotate-180' : ''}`} />
                      )}
                    </button>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Severity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedLogs.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                      <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p>No logs found matching the current filters</p>
                    </td>
                  </tr>
                ) : (
                  paginatedLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {log.timestamp.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500">
                            {formatTimeAgo(log.timestamp)}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                            <User className="w-4 h-4 text-gray-600" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{log.username}</div>
                            <div className="text-xs text-gray-500">{log.ipAddress || 'N/A'}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getActionColor(log.action)}`}>
                          {getActionIcon(log.action)}
                          <span className="ml-2">{log.action.replace('_', ' ').toUpperCase()}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 max-w-md">
                          {log.details}
                          {log.previousValue && log.newValue && (
                            <div className="mt-2 text-xs">
                              <div className="text-red-600">From: {log.previousValue}</div>
                              <div className="text-green-600">To: {log.newValue}</div>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-900">
                          <MapPin className="w-4 h-4 text-gray-400 mr-1" />
                          {log.location || 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border ${getSeverityColor(log.severity)}`}>
                          {log.severity?.toUpperCase() || 'INFO'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setSelectedLog(log)}
                            className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Show</span>
              <select className="px-3 py-1 border border-gray-300 rounded text-sm">
                <option>20</option>
                <option>50</option>
                <option>100</option>
              </select>
              <span className="text-sm text-gray-600">per page</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <div className="flex items-center space-x-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const page = Math.max(1, currentPage - 2) + i;
                  if (page > totalPages) return null;
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                        page === currentPage
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>
              
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity Timeline */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity Timeline</h3>
            <p className="text-sm text-gray-600 mt-1">Latest system events and user actions</p>
          </div>
          
          <div className="p-6">
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {logs.slice(0, 10).map((log, index) => (
                <div key={log.id} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getActionColor(log.action)}`}>
                      {getActionIcon(log.action)}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900">{log.details}</p>
                      <span className="text-xs text-gray-500">{formatTimeAgo(log.timestamp)}</span>
                    </div>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-xs text-gray-500">by {log.username}</span>
                      {log.location && (
                        <span className="text-xs text-gray-500 flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {log.location}
                        </span>
                      )}
                      <span className={`text-xs px-2 py-0.5 rounded ${getSeverityColor(log.severity)}`}>
                        {log.severity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Log Detail Modal */}
      {selectedLog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Log Details</h3>
                <p className="text-sm text-gray-600">#{selectedLog.id}</p>
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              {/* Basic Information */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Timestamp</label>
                      <p className="text-lg text-gray-900">{selectedLog.timestamp.toLocaleString()}</p>
                      <p className="text-sm text-gray-500">{formatTimeAgo(selectedLog.timestamp)}</p>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-700">User</label>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="text-lg font-semibold text-gray-900">{selectedLog.username}</p>
                          <p className="text-sm text-gray-500">{selectedLog.ipAddress || 'IP not recorded'}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-700">Action Type</label>
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mt-1 ${getActionColor(selectedLog.action)}`}>
                        {getActionIcon(selectedLog.action)}
                        <span className="ml-2">{selectedLog.action.replace('_', ' ').toUpperCase()}</span>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-700">Severity Level</label>
                      <span className={`inline-block mt-1 px-3 py-1 rounded-full text-sm font-medium border ${getSeverityColor(selectedLog.severity)}`}>
                        {selectedLog.severity?.toUpperCase() || 'INFO'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Information */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Event Details</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Description</label>
                      <p className="text-gray-900 mt-1 p-3 bg-gray-50 rounded-lg">{selectedLog.details}</p>
                    </div>
                    
                    {selectedLog.location && (
                      <div>
                        <label className="text-sm font-medium text-gray-700">Location</label>
                        <div className="flex items-center space-x-2 mt-1">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <p className="text-gray-900">{selectedLog.location}</p>
                        </div>
                      </div>
                    )}
                    
                    {selectedLog.category && (
                      <div>
                        <label className="text-sm font-medium text-gray-700">Category</label>
                        <p className="text-gray-900 mt-1">{selectedLog.category.replace('_', ' ').toUpperCase()}</p>
                      </div>
                    )}
                    
                    {(selectedLog.previousValue || selectedLog.newValue) && (
                      <div>
                        <label className="text-sm font-medium text-gray-700">Changes Made</label>
                        <div className="mt-2 space-y-2">
                          {selectedLog.previousValue && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                              <div className="flex items-center space-x-2">
                                <span className="text-red-600 font-medium">Previous Value:</span>
                              </div>
                              <p className="text-red-800 mt-1">{selectedLog.previousValue}</p>
                            </div>
                          )}
                          {selectedLog.newValue && (
                            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                              <div className="flex items-center space-x-2">
                                <span className="text-green-600 font-medium">New Value:</span>
                              </div>
                              <p className="text-green-800 mt-1">{selectedLog.newValue}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={() => setSelectedLog(null)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Export This Log
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export { SystemLogs };