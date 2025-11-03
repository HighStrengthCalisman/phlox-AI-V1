import { Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export function HomeIcon({ className, isActive }: { className?: string, isActive: boolean }) {
  const iconId = "home-icon-gradient";
  return (
    <div className={cn('relative', className)}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" >
            <defs>
                <linearGradient id={iconId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="white" />
                <stop offset="100%" stopColor="hsl(var(--primary))" />
                </linearGradient>
            </defs>
            <Home stroke={`url(#${iconId})`} strokeWidth="2" />
        </svg>
        {isActive && (
            <div className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-background border-2 border-primary">
                <span className="text-xs font-bold icon-gradient">N</span>
            </div>
        )}
    </div>
  );
}
