'use client';

import { AuthForm } from '@/components/auth/AuthForm';
import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/shared/Logo';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = async (values: { email: any; password: any; }) => {
    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
      router.push('/');
      return null;
    } catch (error: any) {
      return error.message;
    }
  };

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      // User profile creation is handled by the auth context listener now.
      router.push('/');
      return null;
    } catch (error: any) {
      return error.message;
    }
  };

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
