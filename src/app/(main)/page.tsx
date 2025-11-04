
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { LogOut, User as UserIcon } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { HorizontalCourseCard } from '@/components/shared/HorizontalCourseCard';
import { CircleCourseCard } from '@/components/shared/CircleCourseCard';
import { courses, notes, skills } from '@/lib/data';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { motion } from 'framer-motion';
import { GradientSearchIcon } from '@/components/shared/GradientSearchIcon';
import { WhyEverybodyIsTalkingAboutVibecoding } from '@/components/notes/WhyEverybodyIsTalkingAboutVibecoding';
import { NoteCarouselCard } from '@/components/notes/NoteCarouselCard';
import { SkillSelector } from '@/components/home/SkillSelector';
import { PersonalizedContent } from '@/components/home/PersonalizedContent';
import { updateUserSkills } from '@/lib/firestore';

export default function HomePage() {
  const { user, userProfile, loading } = useAuth();
  const router = useRouter();
  const [selectedSkills, setSelectedSkills] = useState<string[]>(userProfile?.selectedSkills || []);

  useEffect(() => {
    if (userProfile?.selectedSkills) {
      setSelectedSkills(userProfile.selectedSkills);
    }
  }, [userProfile?.selectedSkills]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };
  
  const handleSkillsSelected = async (skills: string[]) => {
    if (user) {
      await updateUserSkills(user.uid, skills);
    }
    setSelectedSkills(skills);
  };

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'AI';
    const names = name.split(' ');
    if (names.length > 1) {
      return names[0][0] + names[names.length - 1][0];
    }
    return name.slice(0, 2);
  };

  const quickStartCourses = courses.filter(c => c.type === 'horizontal').slice(0, 4);
  const softwareCourses = courses.filter(c => c.type === 'circle').slice(0, 5);
  const vibecodingNote = notes.find(n => n.id === 'note-vibecoding');
  const otherNotes = notes.filter(n => n.id !== 'note-vibecoding');
  
  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      <div className="space-y-4 pt-8">
        <div className="flex justify-between items-start">
            <div>
                <h1 className="text-3xl font-bold tracking-tighter font-headline icon-gradient whitespace-nowrap">Welcome, {userProfile?.displayName || 'Aifluencer'}!</h1>
                <p className="text-sm text-foreground mt-1">Ready to start your journey?</p>
            </div>
            {user && userProfile && (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={user.photoURL ?? undefined} alt={userProfile.displayName ?? 'User'} />
                                <AvatarFallback>{getInitials(userProfile.displayName)}</AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end" forceMount>
                        <DropdownMenuItem onClick={() => router.push('/profile')}>
                            <UserIcon className="mr-2 h-4 w-4" />
                            <span>View Profile</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleLogout}>
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Sign Out</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )}
        </div>
        <motion.div className="relative pt-4">
          <Button
            variant="outline"
            className="search-gradient relative w-full justify-start text-white border border-primary/50 h-10 text-sm"
            onClick={() => router.push('/search')}
          >
            <GradientSearchIcon className="mr-2" />
            Search courses, templates, and more...
          </Button>
        </motion.div>
      </div>

      <section className="space-y-4">
        <div className='space-y-2'>
            <h2 className="text-3xl font-headline icon-gradient">Quick start with basics</h2>
        </div>
        <Carousel opts={{ align: 'start', loop: false }} className="w-full">
          <CarouselContent className="-ml-2">
            {vibecodingNote && (
                <CarouselItem className="basis-1/2 md:basis-1/3 pl-2">
                    <WhyEverybodyIsTalkingAboutVibecoding note={vibecodingNote} />
                </CarouselItem>
            )}
            {otherNotes.map((note) => (
              <CarouselItem key={note.id} className="basis-1/2 md:basis-1/3 pl-2">
                <NoteCarouselCard note={note} />
              </CarouselItem>
            ))}
            {quickStartCourses.map((course) => (
              <CarouselItem key={course.id} className="basis-full md:basis-1/2 lg:basis-2/3 pl-2">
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
      
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-headline icon-gradient">Your personalized journey</h2>
          <p className="text-muted-foreground">
            {selectedSkills.length === 0 ? "choose any 3 skills at a time that's fits your interest" : "Your personalized learning path is ready. Explore curated content based on your selections."}
          </p>
        </div>
        {selectedSkills.length === 0 ? (
          <SkillSelector onSkillsSelected={handleSkillsSelected} />
        ) : (
          <PersonalizedContent selectedSkills={selectedSkills} />
        )}
      </section>

    </div>
  );
}
