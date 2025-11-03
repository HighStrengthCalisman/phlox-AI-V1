import { Compass } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ExploreIcon({ className, isActive }: { className?: string, isActive: boolean }) {
  const iconId = "explore-icon-gradient";
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={cn(className)}>
      <defs>
        <linearGradient id={iconId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="hsl(var(--primary))" />
        </linearGradient>
      </defs>
      {isActive ? <circle cx="12" cy="12" r="12" fill="hsl(var(--primary))" /> : null}
      <Compass stroke={isActive ? 'hsl(var(--background))' : `url(#${iconId})`} strokeWidth="2" />
    </svg>
  );
}
