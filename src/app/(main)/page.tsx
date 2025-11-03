'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { SkillSelector } from '@/components/dashboard/SkillSelector';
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { NoteCarouselCard } from '@/components/notes/NoteCarouselCard';

export default function HomePage() {
  const { user, userProfile } = useAuth();
  const [skillsSelected, setSkillsSelected] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (userProfile?.selectedSkills && userProfile.selectedSkills.length >= 3) {
      setSkillsSelected(true);
    }
  }, [userProfile]);
  
  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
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


  const YourPersonalizedJourney = () => {
    if (skillsSelected) {
      const selectedSkillDetails = skills.filter(skill => userProfile?.selectedSkills.includes(skill.name));

      return (
        <section className="space-y-6">
            <h2 className="text-2xl font-headline icon-gradient">Your Personalized Journey</h2>
            <Card>
                <CardHeader>
                    <CardTitle>Curated For You</CardTitle>
                    <CardDescription>Content, challenges, and projects based on your selected skills.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-12 text-center">
                        <h3 className="text-lg font-headline">Personalized Content Coming Soon!</h3>
                        <p className="mt-2 max-w-md text-sm text-muted-foreground">
                            You&apos;ve selected: {selectedSkillDetails.map(s => s.name).join(', ')}. We are preparing your personalized learning path.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </section>
      );
    }
    return <SkillSelector onSkillsUpdated={() => setSkillsSelected(true)} />;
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

      <YourPersonalizedJourney />

    </div>
  );
}
