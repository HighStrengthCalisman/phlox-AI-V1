
'use client';

import { Zap } from 'lucide-react';
import { Button } from '../ui/button';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog';
import { CreditsDialog } from './CreditsDialog';
import { useAuth } from '@/lib/auth';

export function CreditsButton() {
  const { userProfile } = useAuth();
  
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="h-9 rounded-full px-3 text-sm font-bold text-black background-gradient-vertical-inverse">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-black">
            <Zap className="h-4 w-4 text-primary" />
          </div>
          <span>{userProfile?.credits ?? 0}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md border-none p-0">
        <CreditsDialog />
      </DialogContent>
    </Dialog>
  );
}
