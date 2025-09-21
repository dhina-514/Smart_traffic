import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface Emergency {
  id: string;
  type: 'accident' | 'fire' | 'medical' | 'traffic_jam' | 'system_failure';
  location: string;
  coordinates: [number, number];
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  timestamp: Date;
  status: 'active' | 'resolved' | 'in_progress';
}

interface EmergencyContextType {
  emergencies: Emergency[];
  activeEmergencies: Emergency[];
  showAlert: boolean;
  dismissAlert: () => void;
  addEmergency: (emergency: Omit<Emergency, 'id' | 'timestamp'>) => void;
  resolveEmergency: (id: string) => void;
}

const EmergencyContext = createContext<EmergencyContextType | undefined>(undefined);

export const useEmergency = () => {
  const context = useContext(EmergencyContext);
  if (!context) {
    throw new Error('useEmergency must be used within an EmergencyProvider');
  }
  return context;
};

interface EmergencyProviderProps {
  children: ReactNode;
}

export const EmergencyProvider: React.FC<EmergencyProviderProps> = ({ children }) => {
  const [emergencies, setEmergencies] = useState<Emergency[]>([]);
  const [showAlert, setShowAlert] = useState(false);

  // Simulate random emergencies
  useEffect(() => {
    const mockEmergencies: Omit<Emergency, 'id' | 'timestamp'>[] = [
      {
        type: 'accident',
        location: 'MG Road Junction, Bangalore',
        coordinates: [77.5946, 12.9716],
        severity: 'high',
        description: 'Multi-vehicle collision blocking main lane',
        status: 'active'
      },
      {
        type: 'medical',
        location: 'Connaught Place, Delhi',
        coordinates: [77.2167, 28.6315],
        severity: 'critical',
        description: 'Medical emergency reported, ambulance dispatched',
        status: 'in_progress'
      }
    ];

    // Add mock emergencies after 5 seconds
    const timer = setTimeout(() => {
      mockEmergencies.forEach(emergency => addEmergency(emergency));
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const activeEmergencies = emergencies.filter(e => e.status === 'active' || e.status === 'in_progress');

  useEffect(() => {
    if (activeEmergencies.length > 0 && !showAlert) {
      setShowAlert(true);
    }
  }, [activeEmergencies.length]);

  const addEmergency = (emergency: Omit<Emergency, 'id' | 'timestamp'>) => {
    const newEmergency: Emergency = {
      ...emergency,
      id: Date.now().toString(),
      timestamp: new Date()
    };
    
    setEmergencies(prev => [...prev, newEmergency]);
    setShowAlert(true);
  };

  const resolveEmergency = (id: string) => {
    setEmergencies(prev =>
      prev.map(e => e.id === id ? { ...e, status: 'resolved' as const } : e)
    );
  };

  const dismissAlert = () => {
    setShowAlert(false);
  };

  const value: EmergencyContextType = {
    emergencies,
    activeEmergencies,
    showAlert,
    dismissAlert,
    addEmergency,
    resolveEmergency
  };

  return <EmergencyContext.Provider value={value}>{children}</EmergencyContext.Provider>;
};