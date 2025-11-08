'use client';

import { notFound } from 'next/navigation';
import { notes } from '@/lib/data';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { ContentLocker } from '@/components/shared/ContentLocker';
import { Badge } from '@/components/ui/badge';
import { VibecodingExperience } from '@/components/notes/VibecodingExperience';
import React from 'react';

export default function NotePage({ params }: { params: { noteId: string } }) {
  const resolvedParams = React.use(Promise.resolve(params));
  
  if (resolvedParams.noteId === 'what-is-vibecoding') {
    notFound();
  }

  const note = notes.find(n => n.id === resolvedParams.noteId);

  if (!note || note.id === 'note-vibecoding') {
    notFound();
  }

  // @ts-ignore
  const noteImage = placeholderImages.notes[note.id];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-xl">
        <Image
          src={noteImage.url}
          alt={note.title}
          fill
          className="object-cover"
          data-ai-hint={noteImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/40 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <h1 className="text-4xl font-bold md:text-5xl font-headline text-white">{note.title}</h1>
          <div className="mt-4 flex flex-wrap gap-2">
            {note.tags.map(tag => (
              <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12">
        <ContentLocker itemId={note.id} price={note.price}>
          <div className="prose prose-invert prose-lg max-w-none prose-h2:font-headline prose-h2:text-accent prose-a:text-primary">
            <h2>Introduction</h2>
            <p>{note.content}</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat.</p>
            <h2>Deeper Dive</h2>
            <p>Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue. Ut in risus volutpat libero pharetra tempor. Cras vestibulum bibendum augue. Praesent egestas leo in pede. Praesent blandit odio eu enim. Pellentesque sed dui ut augue blandit sodales. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Aliquam nibh.</p>
            <p>Mauris ac mauris sed pede pellentesque fermentum. Maecenas adipiscing ante non diam. Sorbi in justo. Vivamus egestas, erat eget feugiat dictum, mauris mauris pharetra nisi, quis pulvinar arcu dolor vel pede. Nulla facilisi. Integer lorem. Cras turpis. Vivamus eros. Nam consectetuer. Suspendisse potenti.</p>
          </div>
        </ContentLocker>
      </div>
    </div>
  );
}
