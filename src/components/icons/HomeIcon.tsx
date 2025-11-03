import { Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export function HomeIcon({ className, isActive }: { className?: string, isActive: boolean }) {
  return (
    <Home className={cn(className)} style={{ stroke: 'url(#icon-gradient)' }} />
  );
}
