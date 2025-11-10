
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { NoteCard } from '@/components/notes/NoteCard';
import { cn } from '@/lib/utils';
import { Heart, User, ListOrdered } from 'lucide-react';

type AdvancedFilterType = 'trending' | 'following' | 'order';

export function VibecodingAdvanced() {
  const [activeAdvancedFilter, setActiveAdvancedFilter] = useState<AdvancedFilterType>('trending');

  const fineTuningNote = {
    id: 'note-llm',
    title: 'Fine-tuning LLMs',
    tags: ['LLM', 'Fine-tuning', 'Advanced'],
    price: 30,
    content: 'Explore advanced techniques for fine-tuning Large Language Models.'
  };

  return (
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
       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
         <NoteCard note={fineTuningNote} onClick={() => {}} />
      </div>
    </section>
  );
}
