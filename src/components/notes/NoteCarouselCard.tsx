'use client';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Note } from '@/lib/types';
import placeholderImages from '@/lib/placeholder-images.json';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface NoteCarouselCardProps {
  note: Note;
}

export function NoteCarouselCard({ note }: NoteCarouselCardProps) {
  const router = useRouter();
  // @ts-ignore
  const image = placeholderImages.notes[note.id];

  return (
    <Card 
      onClick={() => router.push(`/notes/view/${note.id}`)}
      className="group relative overflow-hidden rounded-xl border-primary/10 transition-all hover:shadow-xl hover:shadow-primary/10 cursor-pointer"
    >
      <Image
        src={image.url}
        alt={note.title}
        width={600}
        height={400}
        className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
        data-ai-hint={image.hint}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      <CardContent className="absolute bottom-0 left-0 right-0 p-4 text-white">
        {note.badge && <Badge variant="secondary" className="mb-2 bg-accent/20 text-accent border-accent/30">{note.badge}</Badge>}
        <h3 className="text-lg font-bold font-headline">{note.title}</h3>
        <Button size="sm" variant="ghost" className="mt-2 h-auto p-0 text-accent hover:text-accent">
          Explore
          <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
