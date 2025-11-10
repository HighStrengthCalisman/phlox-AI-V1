

'use client';

import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { VibecodingIntroduction } from '@/components/skills/VibecodingIntroduction';
import { VibecodingAdvanced } from '@/components/skills/VibecodingAdvanced';

export default function VibecodingPage() {
  const heroImage = placeholderImages.skills.vibecoding;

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
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black to-black/60" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
          <h1 className="text-6xl md:text-7xl font-wordmark" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #3706EB 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Vibecoding
          </h1>
        </div>
      </div>

      <VibecodingIntroduction />
      <VibecodingAdvanced />

    </div>
  );
}
