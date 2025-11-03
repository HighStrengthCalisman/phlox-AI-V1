import { Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TournamentsIcon({ className, isActive }: { className?: string, isActive: boolean }) {
  return (
    <Trophy className={cn(className)} style={{ stroke: 'url(#icon-gradient)' }} />
  );
}
