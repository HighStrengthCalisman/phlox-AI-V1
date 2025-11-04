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

  const vibecodingNote = notes.find(n => n.id === 'note-vibecoding');

  if (!vibecodingNote) {
      // Handle case where vibecoding note is not found, though it should be in data
      return <div>Error: Vibecoding note not found.</div>
  }


  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">Notes</h1>
        <p className="mt-2 text-muted-foreground">
          Expand your knowledge with these curated notes from experts.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {notes.filter(n => n.id !== 'note-vibecoding').map(note => (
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
