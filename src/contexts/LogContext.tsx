import React, { createContext, useContext, useState, ReactNode } from 'react';

interface LogEntry {
  id: string;
  timestamp: Date;
  userId: string;
  username: string;
  action: 'login' | 'logout' | 'mode_change' | 'traffic_light_change' | 'emergency_handled' | 'schedule_change';
  details: string;
  location?: string;
  previousValue?: string;
  newValue?: string;
}

interface LogContextType {
  logs: LogEntry[];
  addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
  exportLogs: (format: 'csv' | 'pdf') => void;
}

const LogContext = createContext<LogContextType | undefined>(undefined);

export const useLog = () => {
  const context = useContext(LogContext);
  if (!context) {
    throw new Error('useLog must be used within a LogProvider');
  }
  return context;
};

interface LogProviderProps {
  children: ReactNode;
}

export const LogProvider: React.FC<LogProviderProps> = ({ children }) => {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const addLog = (log: Omit<LogEntry, 'id' | 'timestamp'>) => {
    const newLog: LogEntry = {
      ...log,
      id: Date.now().toString(),
      timestamp: new Date()
    };
    
    setLogs(prev => [newLog, ...prev]);
  };

  const exportLogs = (format: 'csv' | 'pdf') => {
    if (format === 'csv') {
      const csvContent = [
        'Timestamp,User ID,Username,Action,Details,Location,Previous Value,New Value',
        ...logs.map(log => 
          `${log.timestamp.toISOString()},${log.userId},${log.username},${log.action},${log.details},${log.location || ''},${log.previousValue || ''},${log.newValue || ''}`
        )
      ].join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `traffic_logs_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    }
  };

  const value: LogContextType = {
    logs,
    addLog,
    exportLogs
  };

  return (
    <LogContext.Provider value={value}>
      {children}
    </LogContext.Provider>
  );
};