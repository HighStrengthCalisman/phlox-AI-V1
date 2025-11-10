
'use client';

import { notFound } from 'next/navigation';
import { skills, notes } from '@/lib/data';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import React from 'react';
import { ContentCarousel } from '@/components/home/ContentCarousel';

export default function SkillPage({ params }: { params: { skillId: string } }) {
  const resolvedParams = React.use(Promise.resolve(params));
  const skill = skills.find(s => s.id === resolvedParams.skillId);

  if (!skill) {
    notFound();
  }
  
  if (skill.id === 'vibecoding') {
    // This is handled by src/app/(main)/skills/vibecoding/page.tsx
    // But as a fallback, we can prevent rendering this generic page for it.
    notFound();
  }

  // @ts-ignore
  const heroImage = placeholderImages.skills[skill.id] || placeholderImages.skills['vibecoding'];

  const sections = [
    { title: 'Introduction', category: 'basics' },
    { title: 'Advanced Techniques', category: 'demanded' },
    { title: 'Tools & Platforms', category: 'tools' },
    { title: 'Project-Based Learning', category: 'projects' },
    { title: 'Community Creations', category: 'community' },
    { title: 'Career Paths', category: 'career' },
  ];

  const getNotesForCategory = (category: string) => {
    // This is a mock filter. In a real app, notes would be better tagged.
    // We'll filter by category and ensure it relates to the current skill.
    const categoryNotes = notes.filter(note => note.category === category);
    
    // Simple logic to associate some notes with the skill
    const skillNotes = categoryNotes.filter(note => note.tags.some(tag => skill.name.includes(tag) || tag.includes(skill.name.split(' ')[0])));

    if (skillNotes.length > 0) return skillNotes;

    // Fallback to just category notes if no specific skill notes found
    return categoryNotes.slice(0, 5); // Limit to 5 to avoid overwhelming the user
  }

  return (
    <div className="space-y-12">
      <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-xl">
        <Image
          src={heroImage.url}
          alt={skill.name}
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <h1 className="text-4xl font-bold md:text-5xl font-headline text-white">{skill.name}</h1>
          <p className="mt-2 max-w-lg text-muted-foreground">{skill.description}</p>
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
                selectedSkills={[skill.name]} // Pass current skill for potential filtering
              />
            )
        })}
      </div>

      {notes.filter(n => n.tags.includes(skill.name)).length === 0 && (
         <div className="text-center py-16">
          <h3 className="text-xl font-semibold">Coming Soon!</h3>
          <p className="text-muted-foreground mt-2">Content for {skill.name} is being developed. Check back later!</p>
        </div>
      )}
    </div>
  );
}

