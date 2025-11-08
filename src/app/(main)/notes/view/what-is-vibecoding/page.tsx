
'use client';

import { useState } from 'react';
import { ThreeScene } from '@/components/notes/ThreeScene';
import { Button } from '@/components/ui/button';
import { VibecodingExperience } from '@/components/notes/VibecodingExperience';
import { motion, AnimatePresence } from 'framer-motion';
import { notes } from '@/lib/data';

export default function VibecodingNotePage() {
  const [experienceStarted, setExperienceStarted] = useState(false);
  const note = notes.find(n => n.id === 'note-vibecoding');

  const title = note ? note.title : 'What is Vibecoding?';

  return (
    <div className="h-full w-full">
      <AnimatePresence>
        {!experienceStarted ? (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.5, transition: { duration: 0.8, ease: 'circOut' } }}
            className="absolute inset-0 flex flex-col items-center justify-center z-10"
          >
            <div className="absolute inset-0">
              <ThreeScene />
            </div>
            <div className="relative text-center p-4 space-y-6 bg-background/50 backdrop-blur-sm rounded-xl">
              <h1 className="text-5xl md:text-7xl font-extrabold font-headline text-white" style={{ textShadow: '0 0 20px hsl(var(--primary))' }}>
                {title}
              </h1>
              <p className="max-w-2xl text-lg text-muted-foreground">
                An immersive learning experience designed to fuse code with creativity. Get ready to explore AI concepts in a whole new dimension.
              </p>
              <Button size="lg" onClick={() => setExperienceStarted(true)} className="bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/20">
                Start Experience
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.5, delay: 0.5 } }}
            className="h-full w-full"
          >
            <VibecodingExperience />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
