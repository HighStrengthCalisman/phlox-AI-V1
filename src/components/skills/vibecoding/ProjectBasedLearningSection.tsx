
// src/components/skills/vibecoding/ProjectBasedLearningSection.tsx
'use client';

import { notes } from '@/lib/data';
import { ContentCarousel } from '@/components/home/ContentCarousel';

export function ProjectBasedLearningSection() {
  const projectNotes = notes.filter(note => note.category === 'projects');

  return (
    <ContentCarousel
      title="Project-Based Learning"
      items={projectNotes}
      itemType="note"
      selectedSkills={['Vibecoding', 'Classification', 'Creative AI']}
    />
  );
}
