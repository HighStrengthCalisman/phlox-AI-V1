
'use client';

import { LucideIcon } from 'lucide-react';
import { Button } from '../ui/button';
import { useState } from 'react';

interface ClaimableItemProps {
  icon: LucideIcon;
  title: string;
  amount: number;
  onClaim: () => Promise<boolean | void>;
  initialClaimed?: boolean;
}

export function ClaimableItem({
  icon: Icon,
  title,
  amount,
  onClaim,
  initialClaimed = false,
}: ClaimableItemProps) {
    const [isClaimed, setIsClaimed] = useState(initialClaimed);

    const handleClaim = async () => {
        const success = await onClaim();
        if (success) {
            setIsClaimed(true);
        }
    }

  return (
    <div className="flex items-center justify-between rounded-lg bg-white/5 p-3">
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-accent" />
        <span className="font-wordmark text-base">{title}</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="font-bold text-primary">+{amount}</span>
        <Button
          size="sm"
          className="h-8 rounded-md px-4 font-bold text-black background-gradient-vertical-inverse"
          onClick={handleClaim}
          disabled={isClaimed}
        >
          {isClaimed ? 'Claimed' : 'Claim'}
        </Button>
      </div>
    </div>
  );
}
