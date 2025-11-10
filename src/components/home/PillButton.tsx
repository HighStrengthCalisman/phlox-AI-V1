
'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import React from 'react';

interface PillButtonProps<T> {
  filter: T;
  label: string;
  action: (filter: T) => void;
  active: boolean;
  icon: React.ElementType;
}

export function PillButton<T>({ filter, label, action, active, icon: Icon }: PillButtonProps<T>) {
  return (
    <Button
      onClick={() => action(filter)}
      variant="outline"
      className={cn(
        "rounded-lg text-sm h-8 transition-all duration-300 px-3 border",
        active
          ? "pill-gradient text-black font-semibold border-transparent"
          : "bg-transparent text-white border-accent font-semibold"
      )}
    >
      <Icon className="mr-2 h-4 w-4" />
      {label}
    </Button>
  );
}
