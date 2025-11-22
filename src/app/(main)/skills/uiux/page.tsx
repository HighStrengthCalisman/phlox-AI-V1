
'use client';

import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { ContentCarousel } from '@/components/home/ContentCarousel';
import { courses, notes } from '@/lib/data';
import { CircleCardCarousel } from '@/components/shared/CircleCardCarousel';
import type { Course } from '@/lib/types';

export default function UiUxPage() {
  const heroImage = placeholderImages.skills.uiux;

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
        <CircleCardCarousel title="Tools Needed" courses={toolsCourses} />
      </div>
    </div>
  );
}
