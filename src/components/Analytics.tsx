import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { TrendingUp, Users, Camera, Wifi, Clock, AlertTriangle, Activity, MapPin, Car, Shield, Signal, Zap, Calendar, Target } from 'lucide-react';

const Analytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading effect
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const vehicleCountData = [
    { time: '00:00', camera: 45, sensor: 42, total: 87 },
    { time: '02:00', camera: 32, sensor: 30, total: 62 },
    { time: '04:00', camera: 23, sensor: 21, total: 44 },
    { time: '06:00', camera: 56, sensor: 52, total: 108 },
    { time: '08:00', camera: 78, sensor: 72, total: 150 },
    { time: '10:00', camera: 89, sensor: 84, total: 173 },
    { time: '12:00', camera: 95, sensor: 89, total: 184 },
    { time: '14:00', camera: 87, sensor: 82, total: 169 },
    { time: '16:00', camera: 110, sensor: 102, total: 212 },
    { time: '18:00', camera: 98, sensor: 91, total: 189 },
    { time: '20:00', camera: 67, sensor: 63, total: 130 },
    { time: '22:00', camera: 54, sensor: 50, total: 104 },
  ];

  const dailyTrafficData = [
    { day: 'Mon', vehicles: 2450, incidents: 5 },
    { day: 'Tue', vehicles: 2680, incidents: 3 },
    { day: 'Wed', vehicles: 2340, incidents: 7 },
    { day: 'Thu', vehicles: 2890, incidents: 4 },
    { day: 'Fri', vehicles: 3120, incidents: 8 },
    { day: 'Sat', vehicles: 2780, incidents: 6 },
    { day: 'Sun', vehicles: 2150, incidents: 2 },
  ];

  const vehicleTypeData = [
    { name: 'Cars', value: 45, color: '#3B82F6' },
    { name: 'Bikes', value: 30, color: '#10B981' },
    { name: 'Trucks', value: 15, color: '#F59E0B' },
    { name: 'Buses', value: 10, color: '#EF4444' },
  ];

  const intersectionData = [
    { name: 'MG Road Junction', efficiency: 85, violations: 12, avgWait: 45, status: 'good' },
    { name: 'Connaught Place', efficiency: 92, violations: 8, avgWait: 38, status: 'excellent' },
    { name: 'Marine Drive', efficiency: 78, violations: 15, avgWait: 52, status: 'warning' },
    { name: 'Park Street', efficiency: 88, violations: 10, avgWait: 41, status: 'good' },
    { name: 'Brigade Road', efficiency: 95, violations: 5, avgWait: 32, status: 'excellent' },
    { name: 'Commercial Street', efficiency: 82, violations: 13, avgWait: 48, status: 'good' },
  ];

  const trafficFlowData = [
    { time: '06:00', flow: 120 },
    { time: '07:00', flow: 185 },
    { time: '08:00', flow: 240 },
    { time: '09:00', flow: 210 },
    { time: '10:00', flow: 175 },
    { time: '11:00', flow: 160 },
    { time: '12:00', flow: 190 },
    { time: '13:00', flow: 195 },
    { time: '14:00', flow: 185 },
    { time: '15:00', flow: 200 },
    { time: '16:00', flow: 230 },
    { time: '17:00', flow: 270 },
    { time: '18:00', flow: 250 },
    { time: '19:00', flow: 220 },
    { time: '20:00', flow: 180 },
    { time: '21:00', flow: 140 },
  ];

  const weeklyComparisonData = [
    { week: 'Week 1', currentWeek: 18500, previousWeek: 17200 },
    { week: 'Week 2', currentWeek: 19200, previousWeek: 18100 },
    { week: 'Week 3', currentWeek: 20100, previousWeek: 19400 },
    { week: 'Week 4', currentWeek: 21500, previousWeek: 20800 },
  ];

  const speedAnalysisData = [
    { location: 'Highway A', avgSpeed: 65, speedLimit: 60, compliance: 78 },
    { location: 'Downtown', avgSpeed: 35, speedLimit: 40, compliance: 92 },
    { location: 'School Zone', avgSpeed: 25, speedLimit: 25, compliance: 95 },
    { location: 'Industrial Area', avgSpeed: 45, speedLimit: 50, compliance: 88 },
    { location: 'Residential', avgSpeed: 30, speedLimit: 35, compliance: 85 },
  ];

  const incidentData = [
    { type: 'Speeding', count: 45, severity: 'medium' },
    { type: 'Red Light Violation', count: 23, severity: 'high' },
    { type: 'Wrong Lane', count: 18, severity: 'low' },
    { type: 'No Helmet', count: 67, severity: 'medium' },
    { type: 'Parking Violation', count: 34, severity: 'low' },
  ];

  const getMetricValue = (baseValue, period) => {
    switch (period) {
      case '1d': return Math.round(baseValue * 0.8);
      case '30d': return Math.round(baseValue * 1.3);
      default: return baseValue;
    }
  };

  const LoadingSpinner = () => (
    <div className="flex items-center justify-center h-32">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  );

  const ChartContainer = ({ title, subtitle, children, loading = false, className = "" }) => (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-200 ${className}`}>
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        <p className="text-sm text-gray-600">{subtitle}</p>
      </div>
      <div className="p-6">
        {loading ? <LoadingSpinner /> : children}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 overflow-auto">
      <div className="w-full max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Traffic Analytics Dashboard</h1>
            <p className="text-gray-600 mt-1">Real-time traffic monitoring and performance metrics</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Live Data</span>
            </div>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="1d">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
          </div>
        </div>

        {/* Key Metrics - Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Vehicles</p>
                <p className="text-2xl font-bold text-gray-900">
                  {getMetricValue(18654, selectedPeriod).toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Car className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600 font-medium">+8.2%</span>
              <span className="text-sm text-gray-500 ml-1">vs last period</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">AI Accuracy</p>
                <p className="text-2xl font-bold text-gray-900">94.2%</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <Camera className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full transition-all duration-500" style={{ width: '94.2%' }}></div>
              </div>
              <span className="text-sm text-gray-600 mt-1">Detection precision</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Sensors</p>
                <p className="text-2xl font-bold text-gray-900">245</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <Signal className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <span className="text-sm text-purple-600 font-medium">98.7%</span>
              <span className="text-sm text-gray-500 ml-1">uptime</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Response Time</p>
                <p className="text-2xl font-bold text-gray-900">2.8 min</p>
              </div>
              <div className="p-3 bg-orange-100 rounded-lg">
                <Zap className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1 rotate-180" />
              <span className="text-sm text-green-600 font-medium">-18%</span>
              <span className="text-sm text-gray-500 ml-1">improvement</span>
            </div>
          </div>
        </div>

        {/* Additional Metrics - Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Violations</p>
                <p className="text-2xl font-bold text-red-600">187</p>
              </div>
              <div className="p-3 bg-red-100 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-sm text-gray-600">Last 24 hours</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">System Health</p>
                <p className="text-2xl font-bold text-green-600">99.5%</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-sm text-green-600 font-medium">All systems operational</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Peak Hour</p>
                <p className="text-2xl font-bold text-gray-900">17:00</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-sm text-gray-600">270 vehicles/hr</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Weekly Target</p>
                <p className="text-2xl font-bold text-blue-600">85%</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* First Row Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <ChartContainer 
            title="Vehicle Count by Hour" 
            subtitle="Camera vs Sensor Data Comparison"
            loading={isLoading}
          >
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={vehicleCountData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Bar dataKey="camera" fill="#3B82F6" name="Camera AI" radius={[2, 2, 0, 0]} />
                <Bar dataKey="sensor" fill="#10B981" name="Sensor Data" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>

          <ChartContainer 
            title="Traffic Flow Pattern" 
            subtitle="Real-time flow monitoring"
            loading={isLoading}
          >
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={trafficFlowData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="flowGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="flow" 
                  stroke="#3B82F6" 
                  fillOpacity={1} 
                  fill="url(#flowGradient)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>

        {/* Second Row Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <ChartContainer 
            title="Weekly Traffic Overview" 
            subtitle="Daily vehicle count trends"
            loading={isLoading}
          >
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={dailyTrafficData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="vehicles" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>

          <ChartContainer 
            title="Vehicle Distribution" 
            subtitle="Today's traffic composition"
            loading={isLoading}
          >
            <div className="flex items-center justify-between h-80">
              <ResponsiveContainer width="60%" height="100%">
                <PieChart>
                  <Pie
                    data={vehicleTypeData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    strokeWidth={2}
                  >
                    {vehicleTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-4">
                {vehicleTypeData.map((entry, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: entry.color }}
                    ></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{entry.name}</p>
                      <p className="text-xs text-gray-600">{entry.value}% of traffic</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ChartContainer>
        </div>

        {/* Third Row - New Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <ChartContainer 
            title="Weekly Comparison" 
            subtitle="Current vs previous week performance"
            loading={isLoading}
          >
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyComparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Bar dataKey="currentWeek" fill="#3B82F6" name="Current Week" radius={[2, 2, 0, 0]} />
                <Bar dataKey="previousWeek" fill="#94A3B8" name="Previous Week" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Violation Summary</h2>
              <p className="text-sm text-gray-600">Recent traffic violations by type</p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {incidentData.map((incident, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        incident.severity === 'high' ? 'bg-red-500' :
                        incident.severity === 'medium' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}></div>
                      <span className="text-sm font-medium text-gray-900">{incident.type}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-bold text-gray-900">{incident.count}</span>
                      <span className="text-xs text-gray-500 block">violations</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Speed Analysis Section */}
        <ChartContainer 
          title="Speed Analysis by Location" 
          subtitle="Average speed vs speed limits across monitored zones"
          loading={isLoading}
        >
          <div className="space-y-4">
            {speedAnalysisData.map((location, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-gray-900">{location.location}</h3>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-gray-600">
                      Avg: <span className="font-medium">{location.avgSpeed} km/h</span>
                    </span>
                    <span className="text-gray-600">
                      Limit: <span className="font-medium">{location.speedLimit} km/h</span>
                    </span>
                    <span className={`font-medium ${location.compliance >= 90 ? 'text-green-600' : location.compliance >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {location.compliance}% compliant
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${location.compliance >= 90 ? 'bg-green-500' : location.compliance >= 80 ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${location.compliance}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ChartContainer>

        {/* Intersection Performance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Intersection Performance</h2>
                <p className="text-sm text-gray-600">Real-time monitoring of key traffic points</p>
              </div>
              <MapPin className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {intersectionData.map((intersection, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-gray-900 text-sm">{intersection.name}</h3>
                    <div className="flex items-center space-x-1">
                      {intersection.violations > 12 && (
                        <AlertTriangle className="w-4 h-4 text-yellow-500" />
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        intersection.efficiency >= 90 ? 'bg-green-100 text-green-800' :
                        intersection.efficiency >= 80 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {intersection.efficiency}%
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Violations:</span>
                      <span className="font-medium text-gray-900">{intersection.violations}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Avg Wait:</span>
                      <span className="font-medium text-gray-900">{intersection.avgWait}s</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${
                          intersection.efficiency >= 90 ? 'bg-green-500' :
                          intersection.efficiency >= 80 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${intersection.efficiency}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Information */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">24/7</div>
              <div className="text-sm text-gray-600">Continuous Monitoring</div>
              <div className="text-xs text-gray-500 mt-1">Real-time data processing</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">15+</div>
              <div className="text-sm text-gray-600">Active Intersections</div>
              <div className="text-xs text-gray-500 mt-1">Complete city coverage</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">AI</div>
              <div className="text-sm text-gray-600">Powered Analytics</div>
              <div className="text-xs text-gray-500 mt-1">Machine learning insights</div>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
              <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                <span>Last updated: Just now</span>
                <span>•</span>
                <span>Data refresh: Every 30s</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>System Status: Operational</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { Analytics };