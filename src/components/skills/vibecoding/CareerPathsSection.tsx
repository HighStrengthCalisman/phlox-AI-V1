
// src/components/skills/vibecoding/CareerPathsSection.tsx
'use client';

import { notes } from '@/lib/data';
import { ContentCarousel } from '@/components/home/ContentCarousel';

export function CareerPathsSection() {
  const careerNotes = notes.filter(note => note.category === 'career');

  return (
    <ContentCarousel
      title="Career Paths"
      items={careerNotes}
      itemType="note"
      selectedSkills={['Vibecoding', 'Data Science', 'Career']}
    />
  );
}
