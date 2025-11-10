
'use client';

import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { notes } from '@/lib/data';
import { useRouter } from 'next/navigation';
import { ContentCarousel } from '@/components/home/ContentCarousel';

export default function VibecodingPage() {
  const router = useRouter();
  const heroImage = placeholderImages.skills.vibecoding;

  const sections = [
    { title: 'Introduction', category: 'basics' },
    { title: 'Advanced Techniques', category: 'demanded' },
    { title: 'Tools & Platforms', category: 'tools' },
    { title: 'Project-Based Learning', category: 'projects' },
    { title: 'Community Creations', category: 'community' },
    { title: 'Career Paths', category: 'career' },
  ];
  
  const getNotesForCategory = (category: string) => {
    return notes.filter(note => note.category === category);
  }

  return (
    <div className="space-y-12">
      <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Image
          src={heroImage.url}
          alt="Vibecoding"
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
          <h1 className="text-6xl md:text-7xl font-wordmark" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #3706EB 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Vibecoding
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
                selectedSkills={[]} // No skill filtering on this page
              />
            )
        })}
      </div>

    </div>
  );
}
