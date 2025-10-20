'use client';

import { AuthForm } from '@/components/auth/AuthForm';
import { auth } from '@/lib/firebase';
import { createUserProfile } from '@/lib/firestore';
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/shared/Logo';

export default function SignupPage() {
  const router = useRouter();

  const handleSignup = async (values: { email: any; password: any; }) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
      await createUserProfile(userCredential.user);
      router.push('/');
      return null;
    } catch (error: any) {
      return error.message;
    }
  };

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      // Check if user is new to create a profile
      // This is a simplified check. In a real app, you might check if a document exists in Firestore.
      // `isNewUser` from `getAdditionalUserInfo` is a good indicator.
      await createUserProfile(result.user);
      router.push('/');
      return null;
    } catch (error: any) {
      return error.message;
    }
  };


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
