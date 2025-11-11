
'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Heart } from 'lucide-react';
import type { Note } from '@/lib/types';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { Card } from '../ui/card';

interface NoteCarouselCardProps {
  note: Note;
}

export function NoteCarouselCard({ note }: NoteCarouselCardProps) {
  const router = useRouter();
  const [isLiked, setIsLiked] = useState(false);

  const handleNoteClick = () => {
    if (note.id === 'note-quickstart-1') {
      router.push('/notes/view/art-of-the-prompt');
      return;
    }
    // This is "Getting Started with Generative AI" which is now note-core-1 from data.ts
    // or your first machine learning model, which is also a core concept now.
    // The page name is hardcoded.
    if (note.id === 'note-core-1' || note.id === 'note-ml-basics-1') { 
      router.push('/notes/view/note-01');
      return;
    }
    if (note.id === 'note-vibecoding') {
      router.push(`/notes/view/what-is-vibecoding`);
    } else {
      router.push(`/notes/view/${note.id}`);
    }
  };

  return (
    <div
      onClick={handleNoteClick}
      className="relative group cursor-pointer rounded-3xl bg-gradient-to-b from-[rgba(131,97,255,0.5)] to-[rgba(55,6,235,0.5)] p-px shadow-[0_0_15px_rgba(131,97,255,0.5)] aspect-video"
    >
      <Card className="bg-black !border-none !shadow-none flex flex-col px-6 pt-6 pb-4 rounded-3xl h-full">
        <div className="relative z-10 space-y-4 flex-grow flex flex-col">
          <Badge
            variant="secondary"
            className="bg-primary/20 text-primary-foreground border-primary/30 text-sm w-fit"
          >
            Note
          </Badge>

          <h3 className="text-xl font-bold font-headline text-white h-14">
            {note.title}
          </h3>

          <div className="flex items-center gap-4 pt-4 mt-auto">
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
            <Button onClick={handleNoteClick} className="w-full rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-base font-semibold">
              Read
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
