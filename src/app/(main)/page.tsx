'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { SkillSelector } from '@/components/dashboard/SkillSelector';
import { AiJourneySection } from '@/components/home/AiJourneySection';
import { SearchOverlay } from '@/components/home/SearchOverlay';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { HorizontalCourseCard } from '@/components/shared/HorizontalCourseCard';
import { CircleCourseCard } from '@/components/shared/CircleCourseCard';
import { courses } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function HomePage() {
  const { userProfile } = useAuth();
  const [skillsSelected, setSkillsSelected] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    if (userProfile?.selectedSkills && userProfile.selectedSkills.length >= 3) {
      setSkillsSelected(true);
    }
  }, [userProfile]);

  const quickStartCourses = courses.filter(c => c.type === 'horizontal').slice(0, 5);
  const softwareCourses = courses.filter(c => c.type === 'circle').slice(0, 5);

  return (
    <div className="container mx-auto space-y-12">
      <SearchOverlay open={isSearchOpen} onOpenChange={setIsSearchOpen} />
      
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl font-headline icon-gradient">Welcome, {userProfile?.displayName || 'Aifluencer'}!</h1>
        <p className="text-muted-foreground">Let's start your AI journey today. What will you learn?</p>
        <div className="relative w-full md:w-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-black to-primary/50 rounded-full blur-sm"></div>
          <Button
            variant="outline"
            className="relative w-full justify-start text-muted-foreground md:w-auto bg-background border-primary/30 hover:border-primary/60 transition-colors"
            onClick={() => setIsSearchOpen(true)}
          >
            <Search className="mr-2 h-4 w-4" />
            Search courses, templates, and more...
          </Button>
        </div>
      </div>

      {skillsSelected ? (
        <AiJourneySection skills={userProfile?.selectedSkills || []} />
      ) : (
        <SkillSelector onSkillsUpdated={() => setSkillsSelected(true)} />
      )}

      <section className="space-y-6">
        <h2 className="text-2xl font-headline icon-gradient">Quick start with basics</h2>
        <Carousel opts={{ align: 'start', loop: true }} className="w-full">
          <CarouselContent>
            {quickStartCourses.map((course) => (
              <CarouselItem key={course.id} className="basis-full md:basis-1/2 lg:basis-1/3">
                <HorizontalCourseCard course={course} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-headline icon-gradient">A.I software to learn in 2025</h2>
        <Carousel opts={{ align: 'start' }} className="w-full">
          <CarouselContent>
            {softwareCourses.map((course) => (
              <CarouselItem key={course.id} className="basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6">
                <CircleCourseCard course={course} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

    </div>
  );
}
