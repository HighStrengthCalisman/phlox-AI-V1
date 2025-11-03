import { LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TemplatesIcon({ className, isActive }: { className?: string, isActive: boolean }) {
  return (
    <LayoutGrid className={cn(className)} style={{ stroke: 'url(#icon-gradient)' }} />
  );
}
