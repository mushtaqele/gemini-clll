
import React, { createContext, useState, useContext, ReactNode } from 'react';
import type { User } from '../types';

// Mock user data
const MOCK_USER: User = {
  id: 'user_2fA9mJd8fGk3lPqR7sT9uVwXyZ',
  name: 'Jane Doe',
  avatarUrl: 'https://picsum.photos/seed/janedoe/100/100',
};

interface AuthContextType {
  user: User | null;
  isSignedIn: boolean;
  signIn: () => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const signIn = () => setUser(MOCK_USER);
  const signOut = () => setUser(null);

  const value = { user, isSignedIn: !!user, signIn, signOut };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const useUser = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useUser must be used within an AuthProvider');
  }
  return { user: context.user, isSignedIn: context.isSignedIn };
};

// Mock Clerk components for easy replacement
export const SignedIn: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { isSignedIn } = useAuth();
  return isSignedIn ? <>{children}</> : null;
};

export const SignedOut: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { isSignedIn } = useAuth();
  return !isSignedIn ? <>{children}</> : null;
};
