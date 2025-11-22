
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
import { BookOpen, LayoutGrid, Palette, Rocket, DraftingCompass, Layers } from 'lucide-react';

type BeginnerFilter = 'all' | 'foundation' | 'ux' | 'ui';
type MiniProjectFilter = 'all' | 'beginner' | 'intermediate' | 'advanced';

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

const miniProjectsSubCategories: { [key: string]: string[] } = {
  beginner: [
    'Daily UI redesigns (login screens, dashboards, cards)',
    'To-do list app UI',
    'Weather app interface',
    'Restaurant menu mobile UI',
    'Subscription paywall screen layout',
  ],
  intermediate: [
    'Redesign your college app',
    'Food delivery mini-app UI',
    'Chat app redesign',
    'Build a music app playlist screen',
    'Personal finance tracker UI',
    'Chrome extension UI exploration',
  ],
  advanced: [
    'E-commerce product page redesign',
    'Create a digital wallet UI',
    'Mock travel booking app',
    'Onboarding flow (3–5 screens)',
  ],
};


export default function UiUxPage() {
  const heroImage = placeholderImages.skills.uiux;
  const [activeBeginnerFilter, setActiveBeginnerFilter] = useState<BeginnerFilter>('all');
  const [activeMiniProjectFilter, setActiveMiniProjectFilter] = useState<MiniProjectFilter>('all');


  const sections = [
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
    const filterKey = activeBeginnerFilter as Exclude<BeginnerFilter, 'all'>;
    const titles = beginnerTutorialsSubCategories[filterKey];
    return allBeginnerNotes.filter(note => titles.includes(note.title));
  }

  const getFilteredMiniProjectNotes = () => {
    const allMiniProjectNotes = getNotesForCategory('mini-projects');
    if (activeMiniProjectFilter === 'all') {
      return allMiniProjectNotes;
    }
    const filterKey = activeMiniProjectFilter as Exclude<MiniProjectFilter, 'all'>;
    const titles = miniProjectsSubCategories[filterKey];
    return allMiniProjectNotes.filter(note => titles.includes(note.title));
  };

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

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Mini Projects</h2>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
            <Button
              variant="outline"
              onClick={() => setActiveMiniProjectFilter('all')}
              className={cn("h-10 rounded-full flex-shrink-0", activeMiniProjectFilter === 'all' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
              <LayoutGrid className="mr-2 h-4 w-4" />
              All Projects
            </Button>
            <Button
              variant="outline"
              onClick={() => setActiveMiniProjectFilter('beginner')}
              className={cn("h-10 rounded-full flex-shrink-0", activeMiniProjectFilter === 'beginner' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
              <Rocket className="mr-2 h-4 w-4" />
              Beginner Mini UI Projects
            </Button>
            <Button
              variant="outline"
              onClick={() => setActiveMiniProjectFilter('intermediate')}
              className={cn("h-10 rounded-full flex-shrink-0", activeMiniProjectFilter === 'intermediate' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
              <DraftingCompass className="mr-2 h-4 w-4" />
              Intermediate App Redesigns
            </Button>
            <Button
              variant="outline"
              onClick={() => setActiveMiniProjectFilter('advanced')}
              className={cn("h-10 rounded-full flex-shrink-0", activeMiniProjectFilter === 'advanced' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
              <Layers className="mr-2 h-4 w-4" />
              Advanced Multi-Screen Projects
            </Button>
          </div>
          <ContentCarousel
            key="mini-projects-carousel"
            title=""
            items={getFilteredMiniProjectNotes()}
            itemType="note"
            selectedSkills={['UI/UX']}
          />
        </section>

        <CircleCardCarousel title="Tools Needed" courses={toolsCourses} />

        {sections.map(section => {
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
      </div>
    </div>
  );
}
