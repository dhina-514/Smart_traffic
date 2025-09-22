import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Camera, Users, Clock } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete (Icon.Default.prototype as any)._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface TrafficLight {
  id: string;
  name: string;
  position: [number, number];
  status: 'green' | 'yellow' | 'red';
  vehicleCount: number;
  lastUpdated: string;
  cameraFeed: string;
}

export const TrafficMap: React.FC = () => {
  const [trafficLights] = useState<TrafficLight[]>([
    {
      id: '1',
      name: 'Bhubaneswar - Rajmahal Square',
      position: [20.2961, 85.8245],
      status: 'green',
      vehicleCount: 62,
      lastUpdated: '2 mins ago',
      cameraFeed: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
    },
    {
      id: '2',
      name: 'Cuttack - Badambadi Junction',
      position: [20.4625, 85.8828],
      status: 'red',
      vehicleCount: 89,
      lastUpdated: '1 min ago',
      cameraFeed: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4'
    },
    {
      id: '3',
      name: 'Rourkela - Civic Center',
      position: [22.2604, 84.8536],
      status: 'yellow',
      vehicleCount: 45,
      lastUpdated: '3 mins ago',
      cameraFeed: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
    },
    {
      id: '4',
      name: 'Berhampur - Gandhi Nagar',
      position: [19.3149, 84.7941],
      status: 'green',
      vehicleCount: 38,
      lastUpdated: '1 min ago',
      cameraFeed: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4'
    },
    {
      id: '5',
      name: 'Sambalpur - Khetrajpur Road',
      position: [21.4669, 83.9812],
      status: 'red',
      vehicleCount: 54,
      lastUpdated: '4 mins ago',
      cameraFeed: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
    },
    {
      id: '6',
      name: 'Puri - Grand Road Junction',
      position: [19.8135, 85.8312],
      status: 'green',
      vehicleCount: 71,
      lastUpdated: '2 mins ago',
      cameraFeed: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4'
    },
    {
      id: '7',
      name: 'Balasore - Station Square',
      position: [21.4942, 86.9336],
      status: 'yellow',
      vehicleCount: 29,
      lastUpdated: '5 mins ago',
      cameraFeed: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
    },
    {
      id: '8',
      name: 'Jeypore - Main Road',
      position: [18.8563, 82.5684],
      status: 'green',
      vehicleCount: 33,
      lastUpdated: '3 mins ago',
      cameraFeed: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'green': return '#10B981';
      case 'yellow': return '#F59E0B';
      case 'red': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const createCustomIcon = (status: string) => {
    const color = getStatusColor(status);
    return new Icon({
      iconUrl: `data:image/svg+xml;base64,${btoa(`
        <svg width="25" height="25" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12.5" cy="12.5" r="12" fill="${color}" stroke="white" stroke-width="1"/>
          <circle cx="12.5" cy="12.5" r="8" fill="white"/>
          <circle cx="12.5" cy="12.5" r="6" fill="${color}"/>
        </svg>
      `)}`,
      iconSize: [25, 25],
      iconAnchor: [12, 12],
      popupAnchor: [0, -12],
    });
  };

  return (
    <div className="h-full bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden">
      <div className="p-4 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Odisha Traffic Management Map</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Real-time traffic light status across major cities in Odisha
        </p>
      </div>

      <MapContainer
        center={[20.5, 84.5]} // Center of Odisha
        zoom={7}
        style={{ height: 'calc(100vh - 200px)', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {trafficLights.map((light) => (
          <Marker
            key={light.id}
            position={light.position}
            icon={createCustomIcon(light.status)}
          >
            <Popup className="custom-popup" maxWidth={350}>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">{light.name}</h3>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Current Status:</span>
                    <span 
                      className={`px-2 py-1 rounded-full text-xs font-bold text-white`}
                      style={{ backgroundColor: getStatusColor(light.status) }}
                    >
                      {light.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4 text-gray-500" />
                      <span className="text-sm">Vehicle Count:</span>
                    </div>
                    <span className="text-sm font-bold">{light.vehicleCount}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-sm">Last Updated:</span>
                    </div>
                    <span className="text-sm text-gray-600">{light.lastUpdated}</span>
                  </div>

                  <div className="mt-4 p-2 bg-gray-100 rounded">
                    <div className="flex items-center space-x-2 mb-2">
                      <Camera className="w-4 h-4 text-gray-600" />
                      <span className="text-sm font-medium">Live Camera Feed</span>
                    </div>
                    <video
                      className="w-full h-32 bg-black rounded"
                      controls
                      muted
                      loop
                    >
                      <source src={light.cameraFeed} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                    <div className="bg-green-100 p-2 rounded">
                      <div className="font-semibold">Sensor Data</div>
                      <div>Count: {Math.floor(light.vehicleCount * 0.6)}</div>
                    </div>
                    <div className="bg-blue-100 p-2 rounded">
                      <div className="font-semibold">AI Vision</div>
                      <div>Count: {Math.floor(light.vehicleCount * 0.4)}</div>
                    </div>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};