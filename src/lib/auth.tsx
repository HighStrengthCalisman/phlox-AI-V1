
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from './firebase';
import { getUserProfile, createUserProfile } from './firestore';
import type { UserProfile } from './types';
import { useRouter, usePathname } from 'next/navigation';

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

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true);
      if (user) {
        setUser(user);
        let profile = await getUserProfile(user.uid);
        if (!profile) {
          // If the user exists in auth but not in firestore, create their profile.
          // This can happen with social sign-ins for the first time.
          profile = await createUserProfile(user);
        }
        setUserProfile(profile);

        // Redirect from auth pages if logged in
        if (pathname.startsWith('/login') || pathname.startsWith('/signup')) {
            router.replace('/');
        }
      } else {
        setUser(null);
        setUserProfile(null);
        // Redirect to login if not on a public page and not logged in
        if (!pathname.startsWith('/login') && !pathname.startsWith('/signup')) {
            // allow access to public pages if not logged in
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router, pathname]);


  const handleAddCredits = (amount: number) => {
    if(userProfile) {
        setUserProfile(prev => prev ? ({ ...prev, credits: prev.credits + amount }) : null);
    }
  }

  const value = {
    user,
    userProfile,
    loading,
    addCredits: handleAddCredits,
  };

  return (
    <AuthContext.Provider value={value}>
      {loading ? (
          <div className="flex h-screen w-full items-center justify-center bg-transparent">
            <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
      ) : children }
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
