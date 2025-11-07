
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { User } from 'firebase/auth';
import type { UserProfile } from './types';
import { addCredits } from './firestore'; // Ensure this is a mock or handled appropriately

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  addCredits: (amount: number) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  userProfile: null,
  loading: true,
  addCredits: () => {},
});

const mockUser = {
  uid: 'mock-user-id',
  email: 'test@example.com',
  displayName: 'Aifluencer',
  photoURL: null,
} as User;

const mockUserProfile = {
    uid: 'mock-user-id',
    email: 'test@example.com',
    displayName: 'Aifluencer',
    credits: 100,
    purchasedNotes: [],
    purchasedTemplates: [],
    purchasedCourses: [],
    selectedSkills: ['Machine Learning', 'Data Science', 'Generative AI'],
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(mockUser);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(mockUserProfile);
  const [loading, setLoading] = useState(false);

  const handleAddCredits = (amount: number) => {
    if(userProfile) {
        setUserProfile(prev => prev ? ({ ...prev, credits: prev.credits + amount }) : null);
    }
  }

  return (
    <AuthContext.Provider value={{ user, userProfile, loading, addCredits: handleAddCredits }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
    const { user, loading } = useAuth();
    const router = React.useContext(require('next/navigation').Router);

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    if (loading || !user) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-background">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
            </div>
        );
    }

    return <>{children}</>;
};
