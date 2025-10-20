'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { addPurchasedItem, spendCredits } from '@/lib/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Lock, PlayCircle, Coins } from 'lucide-react';

interface ContentLockerProps {
  itemId: string;
  price: number;
  children: React.ReactNode;
}

export function ContentLocker({ itemId, price, children }: ContentLockerProps) {
  const { user, userProfile } = useAuth();
  const { toast } = useToast();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isWatchingAd, setIsWatchingAd] = useState(false);
  const [adProgress, setAdProgress] = useState(0);
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    if (userProfile?.purchasedNotes?.includes(itemId)) {
      setIsUnlocked(true);
    }
  }, [userProfile, itemId]);
  
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isWatchingAd) {
      timer = setInterval(() => {
        setAdProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            setIsWatchingAd(false);
            setDiscount(0.5); // 50% discount
            toast({
              title: "Ad finished!",
              description: "You've earned a 50% discount.",
            });
            return 100;
          }
          return prev + 10;
        });
      }, 300);
    }
    return () => clearInterval(timer);
  }, [isWatchingAd, toast]);


  const handlePurchase = async () => {
    if (!user) return;
    const finalPrice = Math.ceil(price * (1 - discount));
    const result = await spendCredits(user.uid, finalPrice);
    if (result.success) {
      await addPurchasedItem(user.uid, itemId, 'note');
      setIsUnlocked(true);
      toast({
        title: 'Purchase Successful!',
        description: `You have unlocked this content.`,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Purchase Failed',
        description: result.message,
      });
    }
  };

  if (isUnlocked) {
    return <>{children}</>;
  }

  const finalPrice = Math.ceil(price * (1 - discount));

  return (
    <div className="relative">
      <div className="blur-md select-none pointer-events-none">{children}</div>
      <div className="absolute inset-0 flex items-center justify-center">
        <Card className="w-full max-w-md text-center border-primary/20 shadow-lg shadow-primary/10">
          <CardHeader>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Lock className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="font-headline mt-4">Content Locked</CardTitle>
            <CardDescription>Unlock this content to continue.</CardDescription>
          </CardHeader>
          <CardContent>
            {isWatchingAd ? (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">Watching ad for a discount...</p>
                <Progress value={adProgress} />
              </div>
            ) : (
              <div className="space-y-4">
                <Button onClick={handlePurchase} className="w-full">
                  <Coins className="mr-2 h-4 w-4" />
                  Unlock with {finalPrice} Credits
                  {discount > 0 && <span className="ml-2 line-through text-muted-foreground">{price}</span>}
                </Button>
                <Button variant="outline" onClick={() => setIsWatchingAd(true)} className="w-full" disabled={discount > 0}>
                  <PlayCircle className="mr-2 h-4 w-4" />
                  {discount > 0 ? 'Discount Applied!' : 'Watch Ad for 50% Off'}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
