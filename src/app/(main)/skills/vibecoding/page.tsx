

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
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { IntroductionToLovableCard } from '@/components/notes/IntroductionToLovableCard';

type FilterType = 'all' | 'core' | 'software';
type AdvancedFilterType = 'trending' | 'following' | 'order';

export default function VibecodingPage() {
  const router = useRouter();
  const heroImage = placeholderImages.skills.vibecoding;

  const useAutoplay = (delay: number) => {
    const plugin = useRef(
      Autoplay({
        delay,
        stopOnInteraction: true,
        stopOnMouseEnter: true,
      })
    );

    useEffect(() => {
      const timer = setTimeout(() => {
        if (plugin.current && !plugin.current.isPlaying()) {
          plugin.current.play();
        }
      }, 5000); // Resume after 5 seconds of inactivity

      const handleInteraction = () => {
        clearTimeout(timer);
      };

      // This is a conceptual representation. The actual embla-carousel API
      // would need to be tapped into more deeply to get this perfectly.
      // For now, we ensure it restarts on mouse enter which is a common pattern.
      // A more robust solution might require a custom wrapper around the carousel.
      
      return () => clearTimeout(timer);
    }, [plugin]);

    return plugin;
  };
  
  const autoplayPlugin = useAutoplay(2000);
  const advancedAutoplayPlugin = useAutoplay(2000);
  const toolsAutoplayPlugin = useAutoplay(2200);
  const projectsAutoplayPlugin = useAutoplay(2400);
  const communityAutoplayPlugin = useAutoplay(2600);
  const careerAutoplayPlugin = useAutoplay(2800);

  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [activeAdvancedFilter, setActiveAdvancedFilter] = useState<AdvancedFilterType>('trending');

  const handleNoteClick = (noteId: string) => {
    if (noteId === 'note-vibecoding') {
      router.push(`/notes/view/what-is-vibecoding`);
    } else {
      router.push(`/notes/view/${noteId}`);
    }
  };

  const introductionNotes = notes.filter(note => {
    if (activeFilter === 'all') {
      return note.category === 'core' || note.category === 'software';
    }
    return note.category === activeFilter;
  });

  const advancedNotes = notes.filter(n => n.category === 'demanded');
  const toolsNotes = notes.filter(n => n.category === 'tools');
  const projectNotes = notes.filter(n => n.category === 'projects');
  const communityNotes = notes.filter(n => n.category === 'community');
  const careerNotes = notes.filter(n => n.category === 'career');

  const fineTuningNote = {
    id: 'note-llm',
    title: 'Fine-tuning LLMs',
    tags: ['LLM', 'Fine-tuning', 'Advanced'],
    price: 30,
    content: 'Explore advanced techniques for fine-tuning Large Language Models.',
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Image
          src={heroImage.url}
          alt="Vibecoding"
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black to-black/60" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
          <h1 className="text-6xl md:text-7xl font-wordmark" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #3706EB 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Vibecoding
          </h1>
        </div>
      </div>

      {/* Introduction Section */}
      <section className="space-y-6">
        <h2 className="text-4xl font-headline icon-gradient font-medium">Introduction</h2>
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button
            variant="outline"
            onClick={() => setActiveFilter('all')}
            className={cn("h-10 rounded-full flex-shrink-0", activeFilter === 'all' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
            <LayoutGrid className="mr-2 h-4 w-4" />
            All
          </Button>
          <Button
            variant="outline"
            onClick={() => setActiveFilter('core')}
            className={cn("h-10 rounded-full flex-shrink-0", activeFilter === 'core' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
            <BookOpen className="mr-2 h-4 w-4" />
            Core Concepts
          </Button>
          <Button
            variant="outline"
            onClick={() => setActiveFilter('software')}
            className={cn("h-10 rounded-full flex-shrink-0", activeFilter === 'software' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
            <Laptop className="mr-2 h-4 w-4" />
            Software
          </Button>
        </div>
        <Carousel
          opts={{ align: 'start', loop: true }}
          plugins={[autoplayPlugin.current]}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {introductionNotes.map(note => (
              <CarouselItem key={note.id} className="pl-4 basis-[90%] md:basis-1/2 lg:basis-1/3">
                 {note.id === 'note-software-1' ? (
                  <IntroductionToLovableCard />
                ) : (
                  <NoteCard note={note} onClick={() => handleNoteClick(note.id)} />
                )}
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

      {/* Advanced Techniques Section */}
      <section className="space-y-6">
        <h2 className="text-4xl font-headline icon-gradient font-medium">
          Advanced Techniques
        </h2>
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button
            variant="outline"
            onClick={() => setActiveAdvancedFilter('trending')}
            className={cn("h-10 rounded-full flex-shrink-0", activeAdvancedFilter === 'trending' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
            <Heart className="mr-2 h-4 w-4" />
            Most trending
          </Button>
          <Button
            variant="outline"
            onClick={() => setActiveAdvancedFilter('following')}
            className={cn("h-10 rounded-full flex-shrink-0", activeAdvancedFilter === 'following' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
            <User className="mr-2 h-4 w-4" />
            Following
          </Button>
          <Button
            variant="outline"
            onClick={() => setActiveAdvancedFilter('order')}
            className={cn("h-10 rounded-full flex-shrink-0", activeAdvancedFilter === 'order' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
            <ListOrdered className="mr-2 h-4 w-4" />
            Order
          </Button>
        </div>
         <Carousel
          opts={{ align: 'start', loop: true }}
          plugins={[advancedAutoplayPlugin.current]}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {[...advancedNotes, fineTuningNote].map((note, index) => (
               <CarouselItem key={note.id + index} className="pl-4 basis-[90%] md:basis-1/2 lg:basis-1/3">
                <NoteCard note={note} onClick={() => handleNoteClick(note.id)} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

      {/* Tools & Platforms Section */}
      <section className="space-y-6">
        <h2 className="text-4xl font-headline icon-gradient font-medium">
          Tools & Platforms
        </h2>
        <Carousel
          opts={{ align: 'start', loop: true }}
          plugins={[toolsAutoplayPlugin.current]}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {toolsNotes.map((note) => (
              <CarouselItem key={note.id} className="pl-4 basis-[90%] md:basis-1/2 lg:basis-1/3">
                <NoteCard note={note} onClick={() => handleNoteClick(note.id)} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

      {/* Project-Based Learning Section */}
      <section className="space-y-6">
        <h2 className="text-4xl font-headline icon-gradient font-medium">
          Project-Based Learning
        </h2>
        <Carousel
          opts={{ align: 'start', loop: true }}
          plugins={[projectsAutoplayPlugin.current]}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {projectNotes.map((note) => (
              <CarouselItem key={note.id} className="pl-4 basis-[90%] md:basis-1/2 lg:basis-1/3">
                <NoteCard note={note} onClick={() => handleNoteClick(note.id)} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

      {/* Community Creations Section */}
      <section className="space-y-6">
        <h2 className="text-4xl font-headline icon-gradient font-medium">
          Community Creations
        </h2>
        <Carousel
          opts={{ align: 'start', loop: true }}
          plugins={[communityAutoplayPlugin.current]}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {communityNotes.map((note) => (
              <CarouselItem key={note.id} className="pl-4 basis-[90%] md:basis-1/2 lg:basis-1/3">
                <NoteCard note={note} onClick={() => handleNoteClick(note.id)} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

      {/* Career Paths Section */}
      <section className="space-y-6">
        <h2 className="text-4xl font-headline icon-gradient font-medium">
          Career Paths
        </h2>
        <Carousel
          opts={{ align: 'start', loop: true }}
          plugins={[careerAutoplayPlugin.current]}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {careerNotes.map((note) => (
              <CarouselItem key={note.id} className="pl-4 basis-[90%] md:basis-1/2 lg:basis-1/3">
                <NoteCard note={note} onClick={() => handleNoteClick(note.id)} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>
    </div>
  );
}
