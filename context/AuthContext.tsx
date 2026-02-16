import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('lumina_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email: string) => {
    // Mock login logic
    let newUser: User;
    if (email.includes('admin')) {
      newUser = {
        id: 'admin-1',
        name: 'Admin User',
        email,
        role: 'admin',
        avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=4f46e5&color=fff'
      };
    } else {
      newUser = {
        id: 'user-1',
        name: 'Jane Doe',
        email,
        role: 'user',
        avatar: 'https://ui-avatars.com/api/?name=Jane+Doe&background=random'
      };
    }
    setUser(newUser);
    localStorage.setItem('lumina_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('lumina_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};