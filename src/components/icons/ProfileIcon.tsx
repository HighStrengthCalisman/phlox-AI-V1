import { User } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ProfileIcon({ className, isActive }: { className?: string, isActive: boolean }) {
  return (
    <User className={cn(className)} style={{ stroke: 'url(#icon-gradient)' }} />
  );
}
