
'use client';

import { useState, useRef } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { notes } from '@/lib/data';
import Autoplay from 'embla-carousel-autoplay';
import { PillButton } from './PillButton';
import { LayoutGrid, FileText, BookOpen } from 'lucide-react';
import { LovableStyleCard } from '../shared/LovableStyleCard';
import { useRouter } from 'next/navigation';

type FilterType = 'all' | 'notes' | 'courses';

export function QuickStartSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const autoplayPlugin = useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true, stopOnMouseEnter: true })
  );
  const router = useRouter();

  const vibecodingNote = notes.find(n => n.id === 'note-vibecoding');
  const quickStartNotes = notes.filter(n => n.category === 'basics' || n.category === 'pro-tips');
  
  const allNotes = vibecodingNote ? [vibecodingNote, ...quickStartNotes] : quickStartNotes;

  const handleNoteClick = (noteId: string) => {
    if (noteId === 'note-quickstart-1') {
      router.push('/notes/view/art-of-the-prompt');
      return;
    }
    if (noteId === 'note-core-1' || noteId === 'note-ml-basics-1') { 
      router.push('/notes/view/note-01');
      return;
    }
    if (noteId === 'note-software-1') {
        router.push('/notes/view/note-software-1');
        return;
    }
    if (noteId === 'note-vibecoding') {
      router.push(`/notes/view/what-is-vibecoding`);
    } else {
      router.push(`/notes/view/${noteId}`);
    }
  };
  
  const introductionNote = notes.find(n => n.id === 'note-software-1');

  return (
    <section className="space-y-4">
      <div className="space-y-4">
        <h2 className="text-3xl font-headline icon-gradient font-medium">Quick start with basics</h2>
        <div className="flex gap-2 flex-wrap">
          <PillButton filter="all" label="All" action={() => setActiveFilter('all')} active={activeFilter === 'all'} icon={LayoutGrid} />
          <PillButton filter="notes" label="Notes" action={() => setActiveFilter('notes')} active={activeFilter === 'notes'} icon={FileText} />
          <PillButton filter="courses" label="Courses" action={() => setActiveFilter('courses')} active={activeFilter === 'courses'} icon={BookOpen} />
        </div>
      </div>
      {(activeFilter === 'all' || activeFilter === 'notes') && (
        <Carousel
          opts={{ align: 'start', loop: true }}
          plugins={[autoplayPlugin.current]}
          className="w-full"
        >
          <CarouselContent>
             {introductionNote && (
                <CarouselItem className="basis-[90%] md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                        <LovableStyleCard title={introductionNote.title} onClick={() => handleNoteClick(introductionNote.id)} />
                    </div>
                </CarouselItem>
             )}
            {allNotes.map((note, index) => (
              <CarouselItem key={note.id + index} className="basis-[90%] md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                   <LovableStyleCard title={note.title} onClick={() => handleNoteClick(note.id)} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      )}
    </section>
  );
}
