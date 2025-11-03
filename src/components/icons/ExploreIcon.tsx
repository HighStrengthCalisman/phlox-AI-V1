import { Compass } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ExploreIcon({ className, isActive }: { className?: string, isActive: boolean }) {
  return (
    <Compass className={cn(className)} style={{ stroke: 'url(#icon-gradient)' }} />
  );
}
