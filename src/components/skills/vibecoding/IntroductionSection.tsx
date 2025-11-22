
// src/components/skills/vibecoding/IntroductionSection.tsx
'use client';

import { notes } from '@/lib/data';
import { ContentCarousel } from '@/components/home/ContentCarousel';

export function IntroductionSection() {
  const introductionNotes = notes.filter(note => note.category === 'basics' || note.id === 'note-vibecoding');
  
  return (
    <ContentCarousel
      title="Introduction"
      items={introductionNotes}
      itemType="note"
      selectedSkills={['Vibecoding']}
    />
  );
}
