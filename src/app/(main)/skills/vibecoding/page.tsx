
'use client';

import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { NoteCard } from '@/components/notes/NoteCard';
import { Button } from '@/components/ui/button';
import { notes } from '@/lib/data';
import {
  Heart,
  User,
  ListOrdered,
  BookOpen,
  Laptop,
  LayoutGrid,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function VibecodingPage() {
  const router = useRouter();
  const heroImage = placeholderImages.skills.vibecoding;
  const note = notes.find(n => n.id === 'note-vibecoding');
  const fineTuningNote = {
    id: 'note-llm',
    title: 'Fine-tuning LLMs',
    tags: ['LLM', 'Fine-tuning', 'Advanced'],
    price: 30,
    content: 'Explore advanced techniques for fine-tuning Large Language Models.'
  };


  const handleNoteClick = (noteId: string) => {
    if (noteId === 'note-vibecoding') {
      router.push(`/notes/view/what-is-vibecoding`);
    } else {
      router.push(`/notes/view/${noteId}`);
    }
  };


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
          <h1 className="text-6xl md:text-7xl font-wordmark" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #3706EB 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textShadow: '0 0 15px rgba(55, 6, 235, 0.5)' }}>
            Vibecoding
          </h1>
        </div>
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-headline text-white/90">Introduction</h2>
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button variant="outline" className="pill-gradient text-black font-semibold border-transparent h-9 flex-shrink-0">
            <LayoutGrid className="mr-2 h-4 w-4" />
            All
          </Button>
          <Button variant="outline" className="search-gradient text-white border border-primary/50 h-9 flex-shrink-0">
            <BookOpen className="mr-2 h-4 w-4" />
            Core Concepts
          </Button>
          <Button variant="outline" className="search-gradient text-white border border-primary/50 h-9 flex-shrink-0">
            <Laptop className="mr-2 h-4 w-4" />
            Software
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {note && <div className='h-[160px] w-[240px]'><NoteCard note={note} onClick={() => handleNoteClick(note.id)} /></div>}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-headline text-white/90">
          Advanced Techniques
        </h2>
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button variant="outline" className="search-gradient text-white border border-primary/50 h-9 flex-shrink-0">
            <Heart className="mr-2 h-4 w-4" />
            Most trending
          </Button>
          <Button variant="outline" className="search-gradient text-white border border-primary/50 h-9 flex-shrink-0">
            <User className="mr-2 h-4 w-4" />
            Following
          </Button>
          <Button variant="outline" className="search-gradient text-white border border-primary/50 h-9 flex-shrink-0">
            <ListOrdered className="mr-2 h-4 w-4" />
            Order
          </Button>
        </div>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <div className='h-[160px] w-[240px]'><NoteCard note={fineTuningNote} onClick={() => {}} /></div>
        </div>
      </section>
    </div>
  );
}

    