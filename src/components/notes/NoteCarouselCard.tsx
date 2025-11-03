'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Note } from '@/lib/types';
import { ArrowRight, Heart } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface NoteCarouselCardProps {
  note: Note;
}

export function NoteCarouselCard({ note }: NoteCarouselCardProps) {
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
      className="relative group cursor-pointer p-6 bg-black rounded-2xl border border-transparent hover:border-primary/50 transition-colors duration-300 h-full flex flex-col"
    >
      <div
        className="absolute -inset-px bg-gradient-to-r from-primary to-accent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ zIndex: -1 }}
      ></div>

      <div className="relative z-10 space-y-6 flex-grow flex flex-col">
        <Badge
          variant="secondary"
          className="bg-primary/20 text-primary-foreground border-primary/30 text-sm w-fit"
        >
          Note
        </Badge>

        <h3 className="text-3xl font-bold font-headline text-white flex-grow h-24">
          {note.title}
        </h3>

        <div className="flex items-center gap-4 mt-auto">
          <Button
            variant="outline"
            size="icon"
            className={cn(
              'rounded-lg border-primary/50 text-primary bg-primary/10 hover:bg-primary/20',
              isLiked && 'bg-primary/20 text-primary fill-primary'
            )}
            onClick={e => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
          >
            <Heart className="h-5 w-5" />
          </Button>
          <Button className="w-full rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-base font-semibold">
            Read
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
