import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  gender: string;
  dateOfBirth: string;
  emergencyContact: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (userData: Omit<User, 'id'> & { password: string }) => Promise<boolean>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>({
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+62 812-3456-7890',
    address: 'Jakarta, Indonesia',
    gender: 'Male',
    dateOfBirth: '1990-05-15',
    emergencyContact: '+62 811-2233-4455'
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock login - in real implementation, this would call an API
    if (email && password) {
      setUser({
        id: '1',
        name: 'John Doe',
        email: email,
        phone: '+62 812-3456-7890',
        address: 'Jakarta, Indonesia',
        gender: 'Male',
        dateOfBirth: '1990-05-15',
        emergencyContact: '+62 811-2233-4455'
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const register = async (userData: Omit<User, 'id'> & { password: string }): Promise<boolean> => {
    // Mock registration - in real implementation, this would call an API
    const { password, ...userInfo } = userData;
    setUser({
      id: Date.now().toString(),
      ...userInfo
    });
    return true;
  };

  const isAuthenticated = user !== null;

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      register,
      isAuthenticated
    }}>
      {children}
    </AuthContext.Provider>
  );
};