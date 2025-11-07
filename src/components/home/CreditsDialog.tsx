
'use client';

import { useAuth } from '@/lib/auth';
import { Zap, Star, BookOpen, FileText, Clapperboard } from 'lucide-react';
import { ClaimableItem } from './ClaimableItem';
import { useState } from 'react';
import { addCredits } from '@/lib/firestore';
import { useToast } from '@/hooks/use-toast';
import { DialogHeader, DialogTitle } from '../ui/dialog';

export function CreditsDialog() {
  const { user, userProfile, addCredits: addCreditsToContext } = useAuth();
  const { toast } = useToast();
  const [claimedDaily, setClaimedDaily] = useState(false);

  const handleClaim = async (amount: number, type: string) => {
    if (!user) {
        toast({ title: "You must be logged in to claim credits.", variant: "destructive"});
        return;
    }

    // In a real app, you'd have backend logic to verify these claims.
    // For now, we'll just add the credits on the client.
    await addCredits(user.uid, amount);
    addCreditsToContext(amount); // Update context state immediately

    toast({
        title: "Credits Claimed!",
        description: `You've earned ${amount} credits.`,
    });

    if (type === 'daily') {
        setClaimedDaily(true);
    }

    // You might want to return a value to disable the button in the child component
    return true;
  };

  return (
    <div className="rounded-lg bg-credits-dialog-gradient p-6 text-white shadow-[0_0_15px_rgba(131,97,255,0.5)]">
      <DialogHeader>
        <DialogTitle className="sr-only">Credits Menu</DialogTitle>
      </DialogHeader>
      <div className="flex flex-col items-center text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10">
          <Zap className="h-10 w-10 text-white" />
        </div>
        <p className="mt-4 font-wordmark text-lg opacity-70">Total Credits</p>
        <p className="font-wordmark text-5xl font-bold">
          {userProfile?.credits ?? 0}
        </p>
      </div>

      <div className="mt-8 space-y-3">
        <h3 className="font-headline text-lg">Earn More Credits</h3>
        <ClaimableItem
          icon={Star}
          title="Daily Login"
          amount={5}
          onClaim={() => handleClaim(5, 'daily')}
          initialClaimed={claimedDaily}
        />
        <ClaimableItem
          icon={BookOpen}
          title="Learn 10 new modules"
          amount={20}
          onClaim={() => handleClaim(20, 'modules')}
        />
        <ClaimableItem
          icon={FileText}
          title="Read 10 more blogs"
          amount={15}
          onClaim={() => handleClaim(15, 'blogs')}
        />
        <ClaimableItem
          icon={Clapperboard}
          title="Watch an ad"
          amount={10}
          onClaim={() => handleClaim(10, 'ad')}
        />
      </div>
    </div>
  );
}
