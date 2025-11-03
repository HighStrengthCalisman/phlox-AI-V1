'use client';

import { notes } from '@/lib/data';
import { useRouter } from 'next/navigation';
import { NoteCard } from '@/components/notes/NoteCard';
import { WhyEverybodyIsTalkingAboutVibecoding } from '@/components/notes/WhyEverybodyIsTalkingAboutVibecoding';

export default function NotesPage() {
  const router = useRouter();

  const handleNoteClick = (noteId: string) => {
    if (noteId === 'note-vibecoding') {
      router.push(`/notes/view/what-is-vibecoding`);
    } else {
      router.push(`/notes/view/${noteId}`);
    }
  };

  const vibecodingNote = {
      id: 'note-vibecoding',
      title: 'Why Everyone is Talking About Vibecoding',
      tags: ['Immersive', 'Creative', 'Code'],
      price: 0,
      content: 'An immersive learning experience designed to fuse code with creativity. Get ready to explore AI concepts in a whole new dimension.'
    };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">Notes</h1>
        <p className="mt-2 text-muted-foreground">
          Expand your knowledge with these curated notes from experts.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {notes.map(note => (
          <NoteCard 
            key={note.id} 
            note={note} 
            onClick={() => handleNoteClick(note.id)} 
          />
        ))}
        <div onClick={() => handleNoteClick(vibecodingNote.id)}>
          <WhyEverybodyIsTalkingAboutVibecoding note={vibecodingNote} />
        </div>
      </div>
    </div>
  );
}
