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
    if (note.id === 'note-vibecoding') {
      router.push(`/notes/view/what-is-vibecoding`);
    } else {
      router.push(`/notes/view/${note.id}`);
    }
  };

  return (
    <div
      onClick={handleNoteClick}
      className="relative group cursor-pointer rounded-2xl bg-gradient-to-b from-[rgba(131,97,255,0.5)] to-[rgba(55,6,235,0.5)] p-px shadow-[0_0_15px_rgba(131,97,255,0.5)] h-full"
    >
      <Card className="bg-black !border-none !shadow-none h-full p-3">
        <div className="relative z-10 space-y-2 flex-grow flex flex-col h-full">
          <Badge
            variant="secondary"
            className="bg-primary/20 text-primary-foreground border-primary/30 text-xs w-fit"
          >
            Note
          </Badge>

          <h3 className="text-base font-bold font-body text-white flex-grow">
            {note.title}
          </h3>

          <div className="flex items-center gap-2 mt-auto">
            <Button
              variant="outline"
              size="icon"
              className={cn(
                'rounded-md border-accent/50 text-accent bg-accent/10 hover:bg-accent/20 w-8 h-8',
                isLiked && 'bg-accent/20 text-accent fill-accent'
              )}
              onClick={e => {
                e.stopPropagation();
                setIsLiked(!isLiked);
              }}
            >
              <Heart className="h-4 w-4" />
            </Button>
            <Button className="w-full rounded-md bg-accent hover:bg-accent/90 text-accent-foreground text-sm font-semibold h-8">
              Read
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
