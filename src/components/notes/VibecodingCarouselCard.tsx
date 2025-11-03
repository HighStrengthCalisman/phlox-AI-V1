// src/components/notes/VibecodingCarouselCard.tsx
'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Heart } from 'lucide-react';
import type { Note } from '@/lib/types';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface VibecodingCarouselCardProps {
  note: Note;
}

export function VibecodingCarouselCard({ note }: VibecodingCarouselCardProps) {
  const router = useRouter();
  const [isLiked, setIsLiked] = useState(false);

  const handleNoteClick = () => {
    if (note.id === 'note-vibecoding') {
      router.push(`/notes/view/what-is-vibecoding`);
    } else {
      router.push(`/notes/view/${note.id}`);
    }
  };

  return (
    <div
      onClick={handleNoteClick}
      className="relative group cursor-pointer p-2 bg-black rounded-xl border-2 border-accent/50 transition-colors duration-300 h-full flex flex-col shadow-lg shadow-primary/40"
    >
      <div
        className="absolute -inset-px bg-gradient-to-r from-primary to-accent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ zIndex: -1 }}
      ></div>

      <div className="relative z-10 space-y-2 flex-grow flex flex-col">
        <Badge
          variant="secondary"
          className="bg-primary/20 text-primary-foreground border-primary/30 text-xs w-fit"
        >
          Note
        </Badge>

        <h3 className="text-xl font-bold font-body text-white flex-grow h-12">
          {note.title}
        </h3>

        <div className="flex items-center gap-2 mt-auto">
          <Button
            variant="outline"
            size="icon"
            className={cn(
              'rounded-md border-accent/50 text-accent bg-accent/10 hover:bg-accent/20 w-6 h-6',
              isLiked && 'bg-accent/20 text-accent fill-accent'
            )}
            onClick={e => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
          >
            <Heart className="h-3 w-3" />
          </Button>
          <Button className="w-full rounded-md bg-accent hover:bg-accent/90 text-accent-foreground text-xs font-semibold h-6">
            Read
            <ArrowRight className="ml-1 h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  );
}
