import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Filter, 
  Search, 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Car, 
  TrendingUp, 
  TrendingDown, 
  Eye, 
  FileText, 
  Users,
  Activity,
  Shield,
  Camera,
  Navigation,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Settings,
  ExternalLink,
  ChevronDown,
  X
} from 'lucide-react';

const Reports = () => {
  const [activeTab, setActiveTab] = useState('violations');
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedViolation, setSelectedViolation] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const itemsPerPage = 10;

  // Sample violations data
  const [violations, setViolations] = useState([
    {
      id: 'V001',
      type: 'Speed Violation',
      location: 'MG Road',
      time: '10:30 AM',
      vehicle: 'KA-01-AB-1234',
      severity: 'medium',
      camera: 'CAM-001',
      speed: '65 km/h (50 zone)',
      fine: 1000,
      status: 'pending'
    },
    {
      id: 'V002',
      type: 'Red Light Violation',
      location: 'Connaught Place',
      time: '11:15 AM',
      vehicle: 'DL-02-CD-5678',
      severity: 'high',
      camera: 'CAM-002',
      fine: 5000,
      status: 'processed'
    },
    {
      id: 'V003',
      type: 'Lane Violation',
      location: 'Marine Drive',
      time: '12:45 PM',
      vehicle: 'MH-03-EF-9012',
      severity: 'low',
      camera: 'CAM-003',
      fine: 500,
      status: 'pending'
    },
    {
      id: 'V004',
      type: 'No Helmet',
      location: 'Park Street',
      time: '02:20 PM',
      vehicle: 'WB-04-GH-3456',
      severity: 'medium',
      camera: 'CAM-004',
      fine: 1000,
      status: 'disputed'
    }
  ]);

  const accidents = [
    {
      id: 'A001',
      location: 'MG Road Junction',
      time: '09:30 AM',
      severity: 'minor',
      vehicles: 2,
      injuries: 1,
      description: 'Rear-end collision at traffic signal',
      status: 'resolved'
    },
    {
      id: 'A002',
      location: 'Highway Bypass',
      time: '02:15 PM',
      severity: 'major',
      vehicles: 3,
      injuries: 4,
      description: 'Multi-vehicle collision due to poor visibility',
      status: 'investigating'
    }
  ];

  const emergencyReports = [
    {
      id: 'E001',
      type: 'Medical Emergency',
      location: 'City Hospital Route',
      time: '08:45 AM',
      priority: 'critical',
      responseTime: '3.2 min',
      units: ['AMB-001', 'POLICE-023'],
      status: 'resolved'
    },
    {
      id: 'E002',
      type: 'Fire Emergency',
      location: 'Industrial Area',
      time: '01:20 PM',
      priority: 'high',
      responseTime: '4.8 min',
      units: ['FIRE-007', 'POLICE-015'],
      status: 'active'
    }
  ];

  const analytics = {
    totalViolations: 1247,
    totalFines: 2840000,
    avgResponseTime: 3.4,
    violationTypes: [
      { type: 'Speed Violations', count: 456, percentage: 36.6 },
      { type: 'Red Light', count: 312, percentage: 25.0 },
      { type: 'Lane Violations', count: 234, percentage: 18.8 },
      { type: 'No Helmet', count: 156, percentage: 12.5 },
      { type: 'Others', count: 89, percentage: 7.1 }
    ]
  };

  // Filter violations
  const filteredViolations = violations.filter(violation => {
    const matchesSearch = violation.vehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         violation.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         violation.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || violation.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  // Pagination
  const totalPages = Math.ceil(filteredViolations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedViolations = filteredViolations.slice(startIndex, startIndex + itemsPerPage);

  // Utility functions
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'critical': return 'text-purple-600 bg-purple-50 border-purple-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-50';
      case 'processed': return 'text-green-600 bg-green-50';
      case 'disputed': return 'text-red-600 bg-red-50';
      case 'active': return 'text-blue-600 bg-blue-50';
      case 'resolved': return 'text-green-600 bg-green-50';
      case 'investigating': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const formatTimeAgo = (date) => {
    const minutes = Math.floor((new Date().getTime() - date.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  const refreshData = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLastUpdated(new Date());
    setIsLoading(false);
  };

  const exportReports = () => {
    const csvContent = 'ID,Type,Location,Time,Vehicle,Severity,Fine\n' +
      filteredViolations.map(v => 
        `${v.id},${v.type},${v.location},${v.time},${v.vehicle},${v.severity},${v.fine}`
      ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `traffic-violations-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
              <p className="text-sm text-gray-600 mt-1">
                Traffic violations, accidents, and emergency logs
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-xs text-gray-500">
                Last updated: {formatTimeAgo(lastUpdated)}
              </span>
              <button
                onClick={refreshData}
                disabled={isLoading}
                className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
              <button
                onClick={exportReports}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Export Reports</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Overview */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Violations</p>
                <p className="text-3xl font-bold text-gray-900">{analytics.totalViolations.toLocaleString()}</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">+12.5% from last month</span>
                </div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Fines</p>
                <p className="text-3xl font-bold text-gray-900">₹{(analytics.totalFines / 100000).toFixed(1)}L</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">+8.3% from last month</span>
                </div>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Response Time</p>
                <p className="text-3xl font-bold text-gray-900">{analytics.avgResponseTime}m</p>
                <div className="flex items-center mt-2">
                  <TrendingDown className="w-4 h-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">-15% improvement</span>
                </div>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Cameras</p>
                <p className="text-3xl font-bold text-gray-900">147</p>
                <div className="flex items-center mt-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                  <span className="text-sm text-gray-600">98.6% uptime</span>
                </div>
              </div>
              <div className="p-3 bg-red-50 rounded-lg">
                <Camera className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Violation Types Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Violation Distribution</h3>
          <div className="space-y-4">
            {analytics.violationTypes.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${
                    index === 0 ? 'bg-blue-500' :
                    index === 1 ? 'bg-red-500' :
                    index === 2 ? 'bg-yellow-500' :
                    index === 3 ? 'bg-green-500' : 'bg-purple-500'
                  }`}></div>
                  <span className="text-sm font-medium text-gray-700">{item.type}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        index === 0 ? 'bg-blue-500' :
                        index === 1 ? 'bg-red-500' :
                        index === 2 ? 'bg-yellow-500' :
                        index === 3 ? 'bg-green-500' : 'bg-purple-500'
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">{item.count}</span>
                  <span className="text-sm text-gray-500 w-12 text-right">{item.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('violations')}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'violations'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Traffic Violations</span>
                  <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs">
                    {violations.length}
                  </span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('accidents')}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'accidents'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Car className="w-4 h-4" />
                  <span>Accident Logs</span>
                  <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs">
                    {accidents.length}
                  </span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('emergency')}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'emergency'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4" />
                  <span>Emergency Reports</span>
                  <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs">
                    {emergencyReports.length}
                  </span>
                </div>
              </button>
            </nav>
          </div>

          {/* Filters and Search */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search violations, vehicles, or locations..."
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
                  <span>Filters</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                </button>
              </div>
              <div className="text-sm text-gray-600">
                Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredViolations.length)} of {filteredViolations.length} violations
              </div>
            </div>

            {showFilters && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Severity</label>
                    <select
                      value={severityFilter}
                      onChange={(e) => setSeverityFilter(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="all">All Severities</option>
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="all">All Status</option>
                      <option value="pending">Pending</option>
                      <option value="processed">Processed</option>
                      <option value="disputed">Disputed</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <button
                      onClick={() => {
                        setSearchTerm('');
                        setSeverityFilter('all');
                      }}
                      className="w-full px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Clear Filters
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Content based on active tab */}
          {activeTab === 'violations' && (
            <>
              {/* Violations Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Severity</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fine</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {paginatedViolations.map((violation) => (
                      <tr key={violation.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            <AlertTriangle className={`w-4 h-4 ${
                              violation.severity === 'high' ? 'text-red-500' :
                              violation.severity === 'medium' ? 'text-yellow-500' : 'text-green-500'
                            }`} />
                            <span className="text-sm font-medium text-gray-900">{violation.type}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{violation.location}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{violation.time}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-1">
                            <Car className="w-4 h-4 text-gray-400" />
                            <span className="text-sm font-mono text-gray-900">{violation.vehicle}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getSeverityColor(violation.severity)}`}>
                            {violation.severity.charAt(0).toUpperCase() + violation.severity.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-semibold text-gray-900">₹{violation.fine.toLocaleString()}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(violation.status)}`}>
                            {violation.status.charAt(0).toUpperCase() + violation.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => setSelectedViolation(violation)}
                              className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              className="text-gray-600 hover:text-gray-900 p-1 rounded hover:bg-gray-50 transition-colors"
                              title="Edit"
                            >
                              <Settings className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Show</span>
                  <select className="px-3 py-1 border border-gray-300 rounded text-sm">
                    <option>10</option>
                    <option>25</option>
                    <option>50</option>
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
                      const page = i + 1;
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
            </>
          )}

          {/* Accidents Tab */}
          {activeTab === 'accidents' && (
            <div className="p-6">
              <div className="space-y-4">
                {accidents.map((accident) => (
                  <div key={accident.id} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className={`p-3 rounded-lg ${
                          accident.severity === 'major' ? 'bg-red-100' : 'bg-yellow-100'
                        }`}>
                          <Car className={`w-6 h-6 ${
                            accident.severity === 'major' ? 'text-red-600' : 'text-yellow-600'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="text-lg font-semibold text-gray-900">Accident #{accident.id}</h4>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(accident.severity)}`}>
                              {accident.severity.toUpperCase()}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(accident.status)}`}>
                              {accident.status.charAt(0).toUpperCase() + accident.status.slice(1)}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-3">{accident.description}</p>
                          <div className="grid grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-gray-500">Location:</span>
                              <div className="flex items-center space-x-1 mt-1">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span className="font-medium">{accident.location}</span>
                              </div>
                            </div>
                            <div>
                              <span className="text-gray-500">Time:</span>
                              <div className="flex items-center space-x-1 mt-1">
                                <Clock className="w-4 h-4 text-gray-400" />
                                <span className="font-medium">{accident.time}</span>
                              </div>
                            </div>
                            <div>
                              <span className="text-gray-500">Vehicles:</span>
                              <div className="flex items-center space-x-1 mt-1">
                                <Car className="w-4 h-4 text-gray-400" />
                                <span className="font-medium">{accident.vehicles}</span>
                              </div>
                            </div>
                            <div>
                              <span className="text-gray-500">Injuries:</span>
                              <div className="flex items-center space-x-1 mt-1">
                                <Users className="w-4 h-4 text-gray-400" />
                                <span className="font-medium">{accident.injuries}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <FileText className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Emergency Reports Tab */}
          {activeTab === 'emergency' && (
            <div className="p-6">
              <div className="space-y-4">
                {emergencyReports.map((report) => (
                  <div key={report.id} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className={`p-3 rounded-lg ${
                          report.priority === 'critical' ? 'bg-red-100' :
                          report.priority === 'high' ? 'bg-orange-100' : 'bg-yellow-100'
                        }`}>
                          <Shield className={`w-6 h-6 ${
                            report.priority === 'critical' ? 'text-red-600' :
                            report.priority === 'high' ? 'text-orange-600' : 'text-yellow-600'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="text-lg font-semibold text-gray-900">{report.type}</h4>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(report.priority)}`}>
                              {report.priority.toUpperCase()}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                              {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                            </span>
                          </div>
                          <div className="grid grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-gray-500">Location:</span>
                              <div className="flex items-center space-x-1 mt-1">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span className="font-medium">{report.location}</span>
                              </div>
                            </div>
                            <div>
                              <span className="text-gray-500">Time:</span>
                              <div className="flex items-center space-x-1 mt-1">
                                <Clock className="w-4 h-4 text-gray-400" />
                                <span className="font-medium">{report.time}</span>
                              </div>
                            </div>
                            <div>
                              <span className="text-gray-500">Response Time:</span>
                              <div className="flex items-center space-x-1 mt-1">
                                <Activity className="w-4 h-4 text-gray-400" />
                                <span className="font-medium">{report.responseTime}</span>
                              </div>
                            </div>
                            <div>
                              <span className="text-gray-500">Units:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {report.units.map((unit) => (
                                  <span key={unit} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                                    {unit}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Navigation className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Violation Detail Modal */}
      {selectedViolation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Violation Details</h3>
                <p className="text-sm text-gray-600">#{selectedViolation.id}</p>
              </div>
              <button
                onClick={() => setSelectedViolation(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-6">
              {/* Violation Image Placeholder */}
              <div className="bg-gray-100 rounded-lg p-8 text-center">
                <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Violation Evidence Image</p>
                <p className="text-sm text-gray-400 mt-1">
                  Captured by {selectedViolation.camera} on {selectedViolation.time}
                </p>
              </div>

              {/* Violation Info */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Violation Type</label>
                    <p className="text-lg font-semibold text-gray-900">{selectedViolation.type}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Vehicle Number</label>
                    <p className="text-lg font-mono font-semibold text-gray-900">{selectedViolation.vehicle}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Location</label>
                    <p className="text-lg font-semibold text-gray-900">{selectedViolation.location}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Severity</label>
                    <span className={`inline-block mt-1 px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(selectedViolation.severity)}`}>
                      {selectedViolation.severity.charAt(0).toUpperCase() + selectedViolation.severity.slice(1)}
                    </span>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Fine Amount</label>
                    <p className="text-lg font-semibold text-green-600">₹{selectedViolation.fine.toLocaleString()}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Status</label>
                    <span className={`inline-block mt-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedViolation.status)}`}>
                      {selectedViolation.status.charAt(0).toUpperCase() + selectedViolation.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>

              {selectedViolation.speed && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    <span className="font-medium text-red-800">Speed Violation Details</span>
                  </div>
                  <p className="text-sm text-red-700 mt-2">
                    Vehicle was traveling at {selectedViolation.speed}
                  </p>
                </div>
              )}

              <div className="flex space-x-3">
                <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Process Fine
                </button>
                <button className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                  Send Notice
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  Dispute
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;