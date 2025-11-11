
'use client';

import { notFound } from 'next/navigation';
import { notes } from '@/lib/data';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { ContentLocker } from '@/components/shared/ContentLocker';
import { Badge } from '@/components/ui/badge';
import React from 'react';

export default function NotePage() {
  const note = notes.find(n => n.id === 'note-ml-basics-1');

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
            <h2>What is Generative AI?</h2>
            <p>{note.content}</p>
            <p>Generative AI refers to a category of artificial intelligence algorithms that can generate new content, such as text, images, audio, and synthetic data. Unlike discriminative models that classify or predict, generative models learn the underlying patterns in a dataset and use that knowledge to create new, original outputs.</p>
            
            <h2>How It Works</h2>
            <p>Most modern generative models, like GPT and DALL-E, are based on a type of neural network architecture called a Transformer. They are trained on massive datasets from the internet. This training process allows them to understand the relationships, context, and structure within the data, enabling them to generate coherent and contextually relevant new content.</p>

            <h2>Getting Started: Your First Image</h2>
            <p>One of the most accessible ways to start with generative AI is through text-to-image models. You can use free tools or simple APIs to turn a descriptive sentence into a unique image. Try a prompt like: "A photorealistic image of an astronaut riding a horse on Mars."</p>

            <h2>Conclusion</h2>
            <p>This is just the beginning of your journey. Generative AI is a rapidly evolving field with applications across countless industries. By understanding the basics, you've taken the first step toward becoming a creator in this exciting new landscape.</p>
          </div>
        </ContentLocker>
      </div>
    </div>
  );
}
