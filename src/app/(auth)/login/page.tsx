'use client';

import { AuthForm } from '@/components/auth/AuthForm';
import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/shared/Logo';
import { useAuth } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const handleLogin = async (values: { email: any; password: any; }) => {
    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
      // AuthProvider will handle redirect
      return null;
    } catch (error: any) {
      return error.message;
    }
  };

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      // AuthProvider will handle user creation and redirect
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
      <AuthForm type="login" onSubmit={handleLogin} onGoogleSignIn={handleGoogleSignIn} />
      <p className="text-sm text-muted-foreground">
        Don&apos;t have an account?{' '}
        <Link href="/signup" className="font-semibold text-accent hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
