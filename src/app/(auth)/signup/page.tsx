'use client';

import { AuthForm } from '@/components/auth/AuthForm';
import { auth } from '@/lib/firebase';
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import Link from 'next/link';
import { Logo } from '@/components/shared/Logo';
import { useAuth } from '@/lib/auth';

export default function SignupPage() {
  const { user, loading } = useAuth();

  const handleSignup = async (values: { email: any; password: any; }) => {
    try {
      await createUserWithEmailAndPassword(auth, values.email, values.password);
      // The AuthProvider will handle profile creation and redirect
      return null;
    } catch (error: any) {
      return error.message;
    }
  };

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      // The AuthProvider will handle profile creation and redirect
      return null;
    } catch (error: any) {
      return error.message;
    }
  };

  if (loading || user) {
     return (
      <div className="flex h-screen w-full items-center justify-center bg-transparent">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }


  return (
    <div className="flex flex-col items-center gap-6">
      <Logo />
      <AuthForm type="signup" onSubmit={handleSignup} onGoogleSignIn={handleGoogleSignIn} />
      <p className="text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-accent hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}
