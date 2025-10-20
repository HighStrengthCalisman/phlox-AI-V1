'use client';

import { notes } from '@/lib/data';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

export default function NotesPage() {
  const router = useRouter();

  const handleNoteClick = (noteId: string) => {
    if (noteId === 'note-vibecoding') {
      router.push(`/notes/view/what-is-vibecoding`);
    } else {
      router.push(`/notes/view/${noteId}`);
    }
  };

  const allNotes = [
    ...notes,
    {
      id: 'note-vibecoding',
      title: 'What is Vibecoding?',
      tags: ['Immersive', 'Creative', 'Code'],
      price: 0,
      content: 'An immersive learning experience designed to fuse code with creativity. Get ready to explore AI concepts in a whole new dimension.'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">Notes</h1>
        <p className="mt-2 text-muted-foreground">
          Expand your knowledge with these curated notes from experts.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {allNotes.map(note => {
          // @ts-ignore
          const noteImage = placeholderImages.notes[note.id] || { url: 'https://picsum.photos/seed/502/600/400', hint: 'abstract illustration' };
          return (
            <Card key={note.id} className="group flex flex-col overflow-hidden transition-all hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1">
              <CardHeader className="p-0">
                 <Image
                    src={noteImage.url}
                    alt={note.title}
                    width={600}
                    height={300}
                    className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={noteImage.hint}
                  />
              </CardHeader>
              <CardContent className="p-6 flex-1 flex flex-col">
                <CardTitle className="font-headline text-lg">{note.title}</CardTitle>
                <div className="flex flex-wrap gap-2 mt-2">
                  {note.tags.map(tag => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
                <CardDescription className="mt-2 text-xs flex-1">{note.content.substring(0,100)}...</CardDescription>
              </CardContent>
              <div className="p-6 pt-0">
                <Button onClick={() => handleNoteClick(note.id)} className="w-full">
                  Read More <ArrowRight className="ml-2" />
                </Button>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  );
}
