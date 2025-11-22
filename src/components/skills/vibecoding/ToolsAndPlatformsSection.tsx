
// src/components/skills/vibecoding/ToolsAndPlatformsSection.tsx
'use client';

import { notes } from '@/lib/data';
import { ContentCarousel } from '@/components/home/ContentCarousel';

export function ToolsAndPlatformsSection() {
  const toolsNotes = notes.filter(note => note.category === 'tools');

  return (
    <ContentCarousel
      title="Tools & Platforms"
      items={toolsNotes}
      itemType="note"
      selectedSkills={['Vibecoding', 'TensorFlow', 'Matplotlib']}
    />
  );
}
