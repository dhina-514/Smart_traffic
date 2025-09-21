import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, Camera, Wifi } from 'lucide-react';

export const Analytics: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('7d');

  const vehicleCountData = [
    { time: '00:00', camera: 45, sensor: 42, total: 87 },
    { time: '04:00', camera: 23, sensor: 21, total: 44 },
    { time: '08:00', camera: 78, sensor: 72, total: 150 },
    { time: '12:00', camera: 95, sensor: 89, total: 184 },
    { time: '16:00', camera: 110, sensor: 102, total: 212 },
    { time: '20:00', camera: 67, sensor: 63, total: 130 },
  ];

  const dailyTrafficData = [
    { day: 'Mon', vehicles: 2450 },
    { day: 'Tue', vehicles: 2680 },
    { day: 'Wed', vehicles: 2340 },
    { day: 'Thu', vehicles: 2890 },
    { day: 'Fri', vehicles: 3120 },
    { day: 'Sat', vehicles: 2780 },
    { day: 'Sun', vehicles: 2150 },
  ];

  const vehicleTypeData = [
    { name: 'Cars', value: 45, color: '#3B82F6' },
    { name: 'Bikes', value: 30, color: '#10B981' },
    { name: 'Trucks', value: 15, color: '#F59E0B' },
    { name: 'Buses', value: 10, color: '#EF4444' },
  ];

  const intersectionData = [
    { name: 'MG Road Junction', efficiency: 85, violations: 12, avgWait: 45 },
    { name: 'Connaught Place', efficiency: 92, violations: 8, avgWait: 38 },
    { name: 'Marine Drive', efficiency: 78, violations: 15, avgWait: 52 },
    { name: 'Park Street', efficiency: 88, violations: 10, avgWait: 41 },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Traffic patterns and system performance metrics</p>
        </div>
        
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="1d">Last 24 Hours</option>
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Daily Traffic</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">2,634</p>
            </div>
            <Users className="w-8 h-8 text-blue-600" />
          </div>
          <div className="mt-2 flex items-center">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-sm text-green-600">+12.5% from last week</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Camera Accuracy</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">94.2%</p>
            </div>
            <Camera className="w-8 h-8 text-green-600" />
          </div>
          <div className="mt-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">AI detection precision</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Sensor Coverage</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">98.7%</p>
            </div>
            <Wifi className="w-8 h-8 text-purple-600" />
          </div>
          <div className="mt-2">
            <span className="text-sm text-purple-600">245 active sensors</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Response Time</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">3.2 min</p>
            </div>
            <TrendingUp className="w-8 h-8 text-orange-600" />
          </div>
          <div className="mt-2">
            <span className="text-sm text-orange-600">-15% from last month</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Vehicle Count */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Vehicle Count by Hour</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Camera vs Sensor Data Comparison</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={vehicleCountData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="camera" fill="#3B82F6" name="Camera AI" />
                <Bar dataKey="sensor" fill="#10B981" name="Sensor Data" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Traffic Trend */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Daily Traffic Trend</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Weekly vehicle count overview</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyTrafficData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="vehicles" stroke="#3B82F6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Vehicle Types and Intersection Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vehicle Types Pie Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Vehicle Types Distribution</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Today's traffic composition</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={vehicleTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {vehicleTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Intersection Performance */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Intersection Performance</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Key metrics by location</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {intersectionData.map((intersection, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{intersection.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      intersection.efficiency >= 90 ? 'bg-green-100 text-green-800' :
                      intersection.efficiency >= 80 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {intersection.efficiency}% Efficient
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Violations: </span>
                      <span className="font-medium text-gray-900 dark:text-white">{intersection.violations}</span>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Avg Wait: </span>
                      <span className="font-medium text-gray-900 dark:text-white">{intersection.avgWait}s</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};