
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { LogOut, User as UserIcon, LayoutGrid, FileText, BookOpen } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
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
import { cn } from '@/lib/utils';
import React from 'react';

type FilterType = 'all' | 'notes' | 'courses';
type SoftwareFilterType = 'all' | 'ML' | 'Data' | 'NLP' | 'CV';


export default function HomePage() {
  const { user, userProfile, loading } = useAuth();
  const router = useRouter();
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [activeSoftwareFilter, setActiveSoftwareFilter] = useState<SoftwareFilterType>('all');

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
  
  const allSoftwareCourses = courses.filter(c => c.type === 'circle');
  const softwareCourses = allSoftwareCourses.filter(course => {
    if (activeSoftwareFilter === 'all') return true;
    if (activeSoftwareFilter === 'ML') return course.skill === 'Machine Learning';
    if (activeSoftwareFilter === 'Data') return course.skill === 'Data Science';
    if (activeSoftwareFilter === 'NLP') return course.skill === 'Natural Language Processing';
    if (activeSoftwareFilter === 'CV') return course.skill === 'Computer Vision';
    return false;
  });

  const vibecodingNote = notes.find(n => n.id === 'note-vibecoding');
  const otherNotes = notes.filter(n => n.id.startsWith('note-quickstart'));
  const allNotes = vibecodingNote ? [vibecodingNote, ...otherNotes] : otherNotes;
  
  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const PillButton = ({ filter, label, action, active, icon: Icon }: { filter: any; label: string, action: (f: any) => void, active: boolean, icon: React.ElementType }) => (
    <Button
      onClick={() => action(filter)}
      variant="outline"
      className={cn(
        "rounded-full text-sm h-9 transition-all duration-300 px-4 border",
        active
          ? "pill-gradient text-black font-semibold border-transparent"
          : "bg-transparent text-white border-accent font-semibold"
      )}
    >
      <Icon className="mr-2 h-4 w-4" />
      {label}
    </Button>
  );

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
        <div className='space-y-4'>
            <h2 className="text-3xl font-headline icon-gradient">Quick start with basics</h2>
            <div className="flex gap-2 flex-wrap">
                <PillButton filter="all" label="All" action={setActiveFilter} active={activeFilter === 'all'} icon={LayoutGrid} />
                <PillButton filter="notes" label="Notes" action={setActiveFilter} active={activeFilter === 'notes'} icon={FileText} />
                <PillButton filter="courses" label="Courses" action={setActiveFilter} active={activeFilter === 'courses'} icon={BookOpen} />
            </div>
        </div>
        {(activeFilter === 'all' || activeFilter === 'notes') && (
           <div className="group w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
                <ul className="flex items-center justify-center md:justify-start [&_li]:mx-4 [&_img]:max-w-none animate-marquee group-hover:[animation-play-state:paused]">
                    {allNotes.map((note) => (
                        <li key={`${note.id}-1`}>
                            {note.id === 'note-vibecoding' ? <WhyEverybodyIsTalkingAboutVibecoding note={note} /> : <NoteCarouselCard note={note} />}
                        </li>
                    ))}
                </ul>
                 <ul className="flex items-center justify-center md:justify-start [&_li]:mx-4 [&_img]:max-w-none animate-marquee group-hover:[animation-play-state:paused]" aria-hidden="true">
                    {allNotes.map((note) => (
                        <li key={`${note.id}-2`}>
                            {note.id === 'note-vibecoding' ? <WhyEverybodyIsTalkingAboutVibecoding note={note} /> : <NoteCarouselCard note={note} />}
                        </li>
                    ))}
                </ul>
            </div>
        )}
      </section>
      
      <section className="space-y-6">
        <div className='space-y-4'>
            <h2 className="text-2xl font-headline icon-gradient">A.I software to learn in 2025</h2>
            <div className="flex gap-2 flex-wrap">
                <PillButton filter="all" label="All" action={setActiveSoftwareFilter} active={activeSoftwareFilter === 'all'} icon={LayoutGrid} />
                <PillButton filter="ML" label="ML" action={setActiveSoftwareFilter} active={activeSoftwareFilter === 'ML'} icon={LayoutGrid} />
                <PillButton filter="Data" label="Data" action={setActiveSoftwareFilter} active={activeSoftwareFilter === 'Data'} icon={LayoutGrid} />
                <PillButton filter="NLP" label="NLP" action={setActiveSoftwareFilter} active={activeSoftwareFilter === 'NLP'} icon={LayoutGrid} />
                <PillButton filter="CV" label="CV" action={setActiveSoftwareFilter} active={activeSoftwareFilter === 'CV'} icon={LayoutGrid} />
            </div>
        </div>
        <Carousel opts={{ align: 'start' }} className="w-full">
          <CarouselContent>
            {softwareCourses.map((course) => (
              <CarouselItem key={course.id} className="basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6">
                <div className="rounded-full bg-gradient-to-b from-[rgba(131,97,255,0.5)] to-[rgba(55,6,235,0.5)] p-px shadow-[0_0_15px_rgba(131,97,255,0.5)] transition-all group-hover:from-[rgba(131,97,255,0.7)] group-hover:to-[rgba(55,6,235,0.7)]">
                  <CircleCourseCard course={course} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>
      
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-headline icon-gradient">Your personalized journey</h2>
          <p className="text-muted-foreground">
            choose any 3 skills at a time that you want to learn
          </p>
        </div>
        <SkillSelector 
          initialSkills={selectedSkills} 
          onSkillsSelected={handleSkillsSelected} 
        />
        {selectedSkills.length > 0 && (
          <div className="pt-6">
            <PersonalizedContent selectedSkills={selectedSkills} />
          </div>
        )}
      </section>

    </div>
  );
}
