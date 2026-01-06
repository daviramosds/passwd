import { createContext, useContext, useState, type ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

// Mock user for development without API
const MOCK_USER: User = {
  id: '1',
  name: 'Demo User',
  email: 'demo@example.com'
};

// Set to true to use mock data without API
const USE_MOCK = true;

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(USE_MOCK ? MOCK_USER : null);
  const loading = false;

  const login = (_token: string, userData: User) => {
    if (USE_MOCK) {
      setUser(MOCK_USER);
    } else {
      localStorage.setItem('token', _token);
      setUser(userData);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(USE_MOCK ? MOCK_USER : null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
