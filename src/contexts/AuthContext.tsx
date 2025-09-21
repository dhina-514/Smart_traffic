import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useLog } from './LogContext';

interface User {
  id: string;
  username: string;
  email?: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, password: string, email?: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const { addLog } = useLog();
  const [user, setUser] = useState<User | null>(null);

  const login = async (username: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Default credentials
    if (username === 'admin' && password === 'admin') {
      const adminUser = { id: '1', username: 'admin', email: 'admin@traffic.gov' };
      setUser(adminUser);
      addLog({
        userId: adminUser.id,
        username: adminUser.username,
        action: 'login',
        details: 'Admin user logged in successfully'
      });
      return true;
    }
    
    // Check localStorage for registered users
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const foundUser = users.find((u: any) => u.username === username && u.password === password);
    
    if (foundUser) {
      const loggedInUser = { id: foundUser.id, username: foundUser.username, email: foundUser.email };
      setUser(loggedInUser);
      addLog({
        userId: loggedInUser.id,
        username: loggedInUser.username,
        action: 'login',
        details: 'User logged in successfully'
      });
      return true;
    }
    
    return false;
  };

  const register = async (username: string, password: string, email?: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    
    // Check if username already exists
    if (users.some((u: any) => u.username === username)) {
      return false;
    }
    
    const newUser = {
      id: Date.now().toString(),
      username,
      password,
      email: email || ''
    };
    
    users.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(users));
    
    const registeredUser = { id: newUser.id, username: newUser.username, email: newUser.email };
    setUser(registeredUser);
    addLog({
      userId: registeredUser.id,
      username: registeredUser.username,
      action: 'login',
      details: 'New user registered and logged in'
    });
    return true;
  };

  const logout = () => {
    if (user) {
      addLog({
        userId: user.id,
        username: user.username,
        action: 'logout',
        details: 'User logged out'
      });
    }
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};