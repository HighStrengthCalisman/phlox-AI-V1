'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Search, X, ArrowUpLeft } from 'lucide-react';
import { courses } from '@/lib/data';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { GradientSearchIcon } from '@/components/shared/GradientSearchIcon';

const recentSearches = [
  'light switch',
  'light switch japanese version',
  'charlie puth light switch',
  'light switch acoustic',
];

export default function SearchPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const filteredCourses = useMemo(() => {
    if (!query) return [];
    return courses.filter(
      course =>
        course.title.toLowerCase().includes(query.toLowerCase()) ||
        course.skill.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 4);
  }, [query]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex flex-col bg-background"
    >
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex h-16 items-center gap-4 border-b px-4 bg-background"
      >
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="arrow-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: 'white' }} />
                <stop offset="100%" style={{ stopColor: 'hsl(var(--primary))' }} />
              </linearGradient>
            </defs>
            <ArrowLeft stroke="url(#arrow-gradient)" strokeWidth="2" />
          </svg>
        </Button>
        <div className="relative w-full">
          <Input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search..."
            className="h-10 w-full rounded-full border-primary/50 search-gradient pl-4 pr-10 text-sm icon-gradient placeholder:text-muted-foreground/50"
          />
          {query && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full"
              onClick={() => setQuery('')}
            >
              <X className="h-4 w-4 icon-gradient" />
            </Button>
          )}
        </div>
      </motion.header>

      <main className="flex-1 overflow-y-auto p-4">
        {query ? (
          // Display search results
          <div className="space-y-4">
            {filteredCourses.map(course => {
              // @ts-ignore
              const image = placeholderImages.courses[course.id];
              return (
                <div key={course.id} className="flex items-center gap-4 rounded-lg p-2 hover:bg-secondary">
                  <Image
                    src={image.url}
                    alt={course.title}
                    width={48}
                    height={48}
                    className="aspect-square rounded-md object-cover"
                    data-ai-hint={image.hint}
                  />
                  <div className="flex-1">
                    <p className="font-semibold icon-gradient">{course.title}</p>
                    <p className="text-sm icon-gradient">{course.skill}</p>
                  </div>
                </div>
              );
            })}
             {filteredCourses.length === 0 && (
                <p className="text-center icon-gradient">No results found for &quot;{query}&quot;</p>
            )}
          </div>
        ) : (
          // Display recent searches
          <div className="space-y-2">
            <h2 className="px-2 text-sm font-semibold icon-gradient">Recent</h2>
            {recentSearches.map(term => (
              <div key={term} className="flex items-center justify-between rounded-lg p-2 hover:bg-secondary">
                <button onClick={() => setQuery(term)} className="flex flex-1 items-center gap-4 text-left">
                  <GradientSearchIcon className="h-5 w-5" />
                  <span className="flex-1 icon-gradient">{term}</span>
                </button>
                <button onClick={() => setQuery(term)}>
                    <ArrowUpLeft className="h-5 w-5 transform -rotate-45 icon-gradient" />
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </motion.div>
  );
}
