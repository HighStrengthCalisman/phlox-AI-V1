
'use client';

import { useState, useRef } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { notes } from '@/lib/data';
import { WhyEverybodyIsTalkingAboutVibecoding } from '@/components/notes/WhyEverybodyIsTalkingAboutVibecoding';
import { NoteCarouselCard } from '@/components/notes/NoteCarouselCard';
import Autoplay from 'embla-carousel-autoplay';
import { PillButton } from './PillButton';
import { LayoutGrid, FileText, BookOpen } from 'lucide-react';

type FilterType = 'all' | 'notes' | 'courses';

export function QuickStartSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const autoplayPlugin = useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  const vibecodingNote = notes.find(n => n.id === 'note-vibecoding');
  const quickStartNotes = notes.filter(n => n.category === 'basics' || n.category === 'pro-tips');
  
  const allNotes = vibecodingNote ? [vibecodingNote, ...quickStartNotes] : quickStartNotes;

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
            {allNotes.map((note, index) => (
              <CarouselItem key={note.id + index} className="basis-[90%] md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  {note.id === 'note-vibecoding' ? <WhyEverybodyIsTalkingAboutVibecoding note={note} /> : <NoteCarouselCard note={note} />}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      )}
    </section>
  );
}
