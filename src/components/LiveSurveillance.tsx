import React, { useState, useEffect } from 'react';
import { Camera, Wifi, WifiOff, Play, Pause, Maximize, Volume2 } from 'lucide-react';

interface CameraFeed {
  id: string;
  name: string;
  location: string;
  status: 'online' | 'offline' | 'maintenance';
  videoUrl: string;
  quality: 'HD' | 'FHD' | '4K';
}

export const LiveSurveillance: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCamera, setSelectedCamera] = useState<string | null>(null);

  const cameraFeeds: CameraFeed[] = [
    {
      id: '1',
      name: 'CAM-001',
      location: 'MG Road Junction - North',
      status: 'online',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      quality: 'FHD'
    },
    {
      id: '2',
      name: 'CAM-002',
      location: 'MG Road Junction - South',
      status: 'online',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
      quality: 'HD'
    },
    {
      id: '3',
      name: 'CAM-003',
      location: 'Connaught Place - East',
      status: 'online',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      quality: 'FHD'
    },
    {
      id: '4',
      name: 'CAM-004',
      location: 'Connaught Place - West',
      status: 'maintenance',
      videoUrl: '',
      quality: 'HD'
    },
    {
      id: '5',
      name: 'CAM-005',
      location: 'Marine Drive - Central',
      status: 'online',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
      quality: '4K'
    },
    {
      id: '6',
      name: 'CAM-006',
      location: 'Park Street - Main',
      status: 'offline',
      videoUrl: '',
      quality: 'HD'
    }
  ];

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-600 bg-green-100 border-green-200';
      case 'offline': return 'text-red-600 bg-red-100 border-red-200';
      case 'maintenance': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return <Wifi className="w-4 h-4" />;
      case 'offline': return <WifiOff className="w-4 h-4" />;
      case 'maintenance': return <Camera className="w-4 h-4" />;
      default: return <Camera className="w-4 h-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-bold text-white mb-2">Connecting to Server...</h2>
          <p className="text-gray-400">Establishing secure connection to surveillance network</p>
          <div className="mt-6 space-y-2 text-sm text-gray-500">
            <p>● Authenticating camera feeds...</p>
            <p>● Loading stream protocols...</p>
            <p>● Establishing real-time connection...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Live Surveillance</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Real-time camera feeds from traffic intersections</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Live Stream Active</span>
          </div>
        </div>
      </div>

      {/* Camera Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cameraFeeds.map((camera) => (
          <div 
            key={camera.id} 
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
          >
            {/* Camera Header */}
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">{camera.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{camera.location}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    {camera.quality}
                  </span>
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(camera.status)}`}>
                    {getStatusIcon(camera.status)}
                    <span className="capitalize">{camera.status}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Video Feed */}
            <div className="relative aspect-video bg-black">
              {camera.status === 'online' ? (
                <>
                  <video
                    className="w-full h-full object-cover"
                    controls
                    muted
                    loop
                    autoPlay
                  >
                    <source src={camera.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  
                  {/* Video Overlay Controls */}
                  <div className="absolute top-2 left-2 flex space-x-2">
                    <span className="bg-red-600 text-white px-2 py-1 rounded text-xs font-bold animate-pulse">
                      ● LIVE
                    </span>
                  </div>

                  <div className="absolute bottom-2 right-2 flex space-x-1">
                    <button className="bg-black bg-opacity-50 text-white p-1 rounded hover:bg-opacity-75 transition-colors">
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => setSelectedCamera(selectedCamera === camera.id ? null : camera.id)}
                      className="bg-black bg-opacity-50 text-white p-1 rounded hover:bg-opacity-75 transition-colors"
                    >
                      <Maximize className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <Camera className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">
                      {camera.status === 'offline' ? 'Camera Offline' : 'Under Maintenance'}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Camera Info */}
            <div className="p-4 bg-gray-50 dark:bg-gray-700">
              <div className="flex justify-between items-center text-xs text-gray-600 dark:text-gray-400">
                <span>Viewers: 24</span>
                <span>Uptime: 98.5%</span>
                <span>FPS: 30</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Camera Modal */}
      {selectedCamera && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-6xl">
            <button
              onClick={() => setSelectedCamera(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 text-2xl"
            >
              ×
            </button>
            
            <div className="bg-black rounded-lg overflow-hidden">
              <div className="aspect-video">
                {(() => {
                  const camera = cameraFeeds.find(c => c.id === selectedCamera);
                  return camera && camera.status === 'online' ? (
                    <video
                      className="w-full h-full object-cover"
                      controls
                      autoPlay
                      muted
                      loop
                    >
                      <source src={camera.videoUrl} type="video/mp4" />
                    </video>
                  ) : null;
                })()}
              </div>
              
              <div className="p-4 bg-gray-900 text-white">
                {(() => {
                  const camera = cameraFeeds.find(c => c.id === selectedCamera);
                  return camera ? (
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-bold">{camera.name}</h3>
                        <p className="text-sm text-gray-400">{camera.location}</p>
                      </div>
                      <div className="flex items-center space-x-4 text-sm">
                        <span>Quality: {camera.quality}</span>
                        <span>Status: {camera.status}</span>
                      </div>
                    </div>
                  ) : null;
                })()}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Cameras</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{cameraFeeds.length}</p>
            </div>
            <Camera className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Online</p>
              <p className="text-2xl font-bold text-green-600">{cameraFeeds.filter(c => c.status === 'online').length}</p>
            </div>
            <Wifi className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Offline</p>
              <p className="text-2xl font-bold text-red-600">{cameraFeeds.filter(c => c.status === 'offline').length}</p>
            </div>
            <WifiOff className="w-8 h-8 text-red-600" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Maintenance</p>
              <p className="text-2xl font-bold text-yellow-600">{cameraFeeds.filter(c => c.status === 'maintenance').length}</p>
            </div>
            <Camera className="w-8 h-8 text-yellow-600" />
          </div>
        </div>
      </div>
    </div>
  );
};