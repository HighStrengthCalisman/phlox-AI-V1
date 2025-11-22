
// src/components/skills/vibecoding/AdvancedTechniquesSection.tsx
'use client';

import { notes } from '@/lib/data';
import { ContentCarousel } from '@/components/home/ContentCarousel';

export function AdvancedTechniquesSection() {
  const advancedNotes = notes.filter(note => note.category === 'demanded' || note.tags.includes('Advanced'));

  return (
    <ContentCarousel
      title="Advanced Techniques"
      items={advancedNotes}
      itemType="note"
      selectedSkills={['Vibecoding', 'LLM', 'Fine-tuning']}
    />
  );
}
