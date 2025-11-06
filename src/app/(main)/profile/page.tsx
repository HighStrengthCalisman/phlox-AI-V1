'use client';

import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { Coins, LogOut, ShieldCheck } from 'lucide-react';

export default function ProfilePage() {
  const { user, userProfile } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'AI';
    const names = name.split(' ');
    if (names.length > 1) {
      return names[0][0] + names[names.length - 1][0];
    }
    return name.slice(0, 2);
  };

  const unlockedItemsCount = (userProfile?.purchasedCourses?.length ?? 0) +
    (userProfile?.purchasedNotes?.length ?? 0) +
    (userProfile?.purchasedTemplates?.length ?? 0);

  return (
    <div className="container mx-auto max-w-2xl space-y-8">
      <div className="rounded-2xl bg-gradient-to-b from-[rgba(131,97,255,0.5)] to-[rgba(55,6,235,0.5)] p-px shadow-[0_0_15px_rgba(131,97,255,0.5)]">
        <Card className="!border-none !shadow-none bg-card">
          <CardHeader className="flex flex-col items-center text-center">
            <Avatar className="h-24 w-24 mb-4">
              <AvatarImage src={user?.photoURL ?? undefined} alt={userProfile?.displayName ?? 'User'} />
              <AvatarFallback className="text-3xl">{getInitials(userProfile?.displayName)}</AvatarFallback>
            </Avatar>
            <CardTitle className="text-3xl font-headline">{userProfile?.displayName || 'AI User'}</CardTitle>
            <CardDescription>{userProfile?.email}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-around rounded-lg bg-secondary p-4">
              <div className="text-center">
                <div className="flex items-center gap-2 text-2xl font-bold text-accent">
                  <Coins />
                  <span>{userProfile?.credits ?? 0}</span>
                </div>
                <p className="text-sm text-muted-foreground">Credits</p>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-2 text-2xl font-bold text-accent">
                  <ShieldCheck />
                  <span>{unlockedItemsCount}</span>
                </div>
                <p className="text-sm text-muted-foreground">Items Unlocked</p>
              </div>
            </div>
            <Button onClick={handleLogout} variant="outline" className="w-full">
              <LogOut className="mr-2 h-4 w-4" />
              Log Out
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}