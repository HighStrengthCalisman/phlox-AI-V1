
// src/components/skills/vibecoding/CommunityCreationsSection.tsx
'use client';

import { notes } from '@/lib/data';
import { ContentCarousel } from '@/components/home/ContentCarousel';

export function CommunityCreationsSection() {
  const communityNotes = notes.filter(note => note.category === 'community');

  return (
    <ContentCarousel
      title="Community Creations"
      items={communityNotes}
      itemType="note"
      selectedSkills={['Vibecoding', 'NLP', 'Databases']}
    />
  );
}
