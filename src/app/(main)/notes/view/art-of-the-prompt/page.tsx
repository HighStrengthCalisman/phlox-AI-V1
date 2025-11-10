
'use client';

import { notFound } from 'next/navigation';
import { notes } from '@/lib/data';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { ContentLocker } from '@/components/shared/ContentLocker';
import { Badge } from '@/components/ui/badge';
import React from 'react';

export default function ArtOfThePromptPage() {
  const note = notes.find(n => n.id === 'note-quickstart-1');

  if (!note) {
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
            <h2>The Essence of a Good Prompt</h2>
            <p>{note.content}</p>
            <p>A prompt is more than just a question; it's a conversation starter with an AI. The quality of the output you receive is directly proportional to the quality of the prompt you provide. Think of yourself as a director guiding an actor. You need to provide clear instructions, context, and constraints to get the desired performance.</p>
            
            <h2>Key Techniques</h2>
            
            <h3>Zero-Shot Prompting</h3>
            <p>This is the most basic form of prompting where you ask the model to perform a task without any prior examples. For instance: "Translate 'hello world' to French."</p>

            <h3>Few-Shot Prompting</h3>
            <p>Here, you provide a few examples of the task you want the AI to perform. This helps the model understand the pattern and desired output format. For example:</p>
            <pre><code>English: sea otter -> French: loutre de mer
English: peppermint -> French: menthe poivrée
English: cheese -> French:</code></pre>
            
            <h3>Chain-of-Thought (CoT) Prompting</h3>
            <p>For complex reasoning tasks, you can guide the model to "think step by step." By showing your reasoning process in the examples, you encourage the model to follow a similar logical chain, leading to more accurate results.</p>

            <h2>Conclusion</h2>
            <p>Mastering the art of the prompt is a crucial skill in the age of generative AI. By understanding these fundamental techniques, you can unlock more powerful and nuanced capabilities from any large language model.</p>
          </div>
        </ContentLocker>
      </div>
    </div>
  );
}
