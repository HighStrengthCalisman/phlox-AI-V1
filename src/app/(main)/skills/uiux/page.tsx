
'use client';

import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { ContentCarousel } from '@/components/home/ContentCarousel';
import { courses, notes } from '@/lib/data';
import { CircleCardCarousel } from '@/components/shared/CircleCardCarousel';
import type { Course, Note } from '@/lib/types';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { BookOpen, LayoutGrid, Palette } from 'lucide-react';

type BeginnerFilter = 'all' | 'foundation' | 'ux' | 'ui';

const beginnerTutorialsSubCategories: { [key: string]: string[] } = {
  foundation: [
    'Understanding UI vs UX',
    'What is a design problem?',
    'Psychology of users (BJ Fogg & Dual Process Theory)',
    'How to observe real-world UX patterns',
  ],
  ux: [
    'Design Thinking Framework',
    'User journeys & flows',
    'Information architecture basics',
    'Accessibility basics (WCAG intro)',
    'UX writing fundamentals',
  ],
  ui: [
    'Wireframing fundamentals',
    'Atomic design explained simply',
    'Visual hierarchy principles',
    'Introduction to typography',
    'Colour theory basics for UI',
    'Layout & grid systems',
  ],
};


export default function UiUxPage() {
  const heroImage = placeholderImages.skills.uiux;
  const [activeBeginnerFilter, setActiveBeginnerFilter] = useState<BeginnerFilter>('all');


  const sections = [
    { title: 'Beginner Tutorials', category: 'beginner-tutorials' },
    { title: 'Mini Projects', category: 'mini-projects' },
    { title: 'Case Studies', category: 'case-studies' },
    { title: 'Community Creations', category: 'community-creations' },
    { title: 'Skill Challenges', category: 'skill-challenges' },
    { title: 'Trends & Updates', category: 'trends-updates' },
  ];

  const getNotesForCategory = (category: string) => {
    return notes.filter(note => note.category === category);
  };
  
  const getFilteredBeginnerNotes = () => {
    const allBeginnerNotes = getNotesForCategory('beginner-tutorials');
    if (activeBeginnerFilter === 'all') {
      return allBeginnerNotes;
    }
    const filterKey = activeBeginnerFilter === 'foundation' ? 'foundation' : activeBeginnerFilter === 'ux' ? 'ux' : 'ui';
    const titles = beginnerTutorialsSubCategories[filterKey];
    return allBeginnerNotes.filter(note => titles.includes(note.title));
  }

  const toolsCourses = courses.filter(course => course.category === 'tools-needed') as Course[];

  return (
    <div className="space-y-12">
      <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Image
          src={heroImage.url}
          alt="UI/UX Design with AI"
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
          <h1 className="text-6xl md:text-7xl font-wordmark" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #ec4899 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            UI/UX Design
          </h1>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Beginner Tutorials</h2>
           <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button 
                variant="outline"
                onClick={() => setActiveBeginnerFilter('all')}
                className={cn("h-10 rounded-full flex-shrink-0", activeBeginnerFilter === 'all' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                <LayoutGrid className="mr-2 h-4 w-4" />
                All
              </Button>
              <Button 
                variant="outline"
                onClick={() => setActiveBeginnerFilter('foundation')}
                className={cn("h-10 rounded-full flex-shrink-0", activeBeginnerFilter === 'foundation' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                <BookOpen className="mr-2 h-4 w-4" />
                Foundation of UI/UX
              </Button>
              <Button
                variant="outline"
                onClick={() => setActiveBeginnerFilter('ux')}
                className={cn("h-10 rounded-full flex-shrink-0", activeBeginnerFilter === 'ux' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                <LayoutGrid className="mr-2 h-4 w-4" />
                UX Fundamentals
              </Button>
              <Button
                variant="outline"
                onClick={() => setActiveBeginnerFilter('ui')}
                className={cn("h-10 rounded-full flex-shrink-0", activeBeginnerFilter === 'ui' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                <Palette className="mr-2 h-4 w-4" />
                UI Design Fundamentals
              </Button>
            </div>
            <ContentCarousel
              key="beginner-tutorials-carousel"
              title=""
              items={getFilteredBeginnerNotes()}
              itemType="note"
              selectedSkills={['UI/UX']}
            />
        </section>

        {sections.filter(s => s.category !== 'beginner-tutorials').map(section => {
          const sectionNotes = getNotesForCategory(section.category);
          if (sectionNotes.length === 0) return null;
          return (
            <ContentCarousel
              key={section.title}
              title={section.title}
              items={sectionNotes}
              itemType="note"
              selectedSkills={['UI/UX']}
            />
          );
        })}
        <CircleCardCarousel title="Tools Needed" courses={toolsCourses} />
      </div>
    </div>
  );
}
