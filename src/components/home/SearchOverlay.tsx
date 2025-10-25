'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';


type SearchOverlayProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function SearchOverlay({ open, onOpenChange }: SearchOverlayProps) {
  const [query, setQuery] = useState('');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="h-full max-h-[90vh] w-full max-w-[90vw] sm:max-w-2xl bg-background/80 backdrop-blur-lg p-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Search</DialogTitle>
          <DialogDescription>Search for courses, templates, and more.</DialogDescription>
        </DialogHeader>
        <div className="p-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search anything..."
              className="h-12 w-full rounded-full bg-secondary pl-12 text-lg"
            />
          </div>
        </div>
        <div className="p-6 pt-0 text-center text-muted-foreground">
          {query ? <p>Showing results for "{query}"...</p> : <p>Start typing to find courses, templates, and more.</p>}
        </div>
      </DialogContent>
    </Dialog>
  );
}
