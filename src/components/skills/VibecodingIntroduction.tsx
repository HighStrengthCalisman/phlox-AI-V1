
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { NoteCard } from '@/components/notes/NoteCard';
import { cn } from '@/lib/utils';
import { notes } from '@/lib/data';
import { LayoutGrid, BookOpen, Laptop } from 'lucide-react';

type FilterType = 'all' | 'core' | 'software';

export function VibecodingIntroduction() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const handleNoteClick = (noteId: string) => {
    if (noteId === 'note-vibecoding') {
      router.push(`/notes/view/what-is-vibecoding`);
    } else {
      router.push(`/notes/view/${noteId}`);
    }
  };

  const filteredNotes = notes.filter(note => {
    if (activeFilter === 'all') {
      return note.category === 'core' || note.category === 'software';
    }
    return note.category === activeFilter;
  });

  return (
    <section className="space-y-6">
      <h2 className="text-4xl font-headline icon-gradient font-medium">Introduction</h2>
      <div className="flex gap-2 overflow-x-auto pb-2">
        <Button
          variant="outline"
          onClick={() => setActiveFilter('all')}
          className={cn("h-10 rounded-full flex-shrink-0", activeFilter === 'all' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
          <LayoutGrid className="mr-2 h-4 w-4" />
          All
        </Button>
        <Button
          variant="outline"
          onClick={() => setActiveFilter('core')}
          className={cn("h-10 rounded-full flex-shrink-0", activeFilter === 'core' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
          <BookOpen className="mr-2 h-4 w-4" />
          Core Concepts
        </Button>
        <Button
          variant="outline"
          onClick={() => setActiveFilter('software')}
          className={cn("h-10 rounded-full flex-shrink-0", activeFilter === 'software' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
          <Laptop className="mr-2 h-4 w-4" />
          Software
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredNotes.map(note => (
            <NoteCard key={note.id} note={note} onClick={() => handleNoteClick(note.id)} />
        ))}
      </div>
    </section>
  );
}
