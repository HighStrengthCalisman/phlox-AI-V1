
'use client';

import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { ContentCarousel } from '@/components/home/ContentCarousel';
import { courses, notes } from '@/lib/data';
import { CircleCardCarousel } from '@/components/shared/CircleCardCarousel';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { 
    BookOpen, LayoutGrid, Palette, Rocket, DraftingCompass, Layers, Search, Heart, Cpu, BrainCircuit, Users, BarChart3, TrendingUp, FlaskConical, Lightbulb, Zap, Clock, Scissors, SearchCheck, Puzzle, Trophy, ArrowLeft, Phone, Server, Wrench, Shield, Workflow, FolderKanban, UsersRound, Hand, BarChart, BotMessageSquare, Mailbox, Shapes, MessageSquareHeart, Award, Timer, Target, User, Briefcase, Database, Film, Image as ImageIcon, Mic, Code, Workflow as WorkflowIcon, Gamepad, Star, Folder, Users2, LineChart, TrendingUp as TrendingUpIcon
} from 'lucide-react';
import { useRouter } from 'next/navigation';

type BeginnerFilter = 'all' | 'fundamentals' | 'comparison' | 'prompts' | 'workflow' | 'controls';
type MiniProjectFilter = 'all' | 'beginner' | 'intermediate' | 'advanced';
type ToolsFilter = 'all' | 'primary-video' | 'primary-image' | 'support' | 'reference' | 'hardware';
type CaseStudyFilter = 'all' | 'creator' | 'industry' | 'technical';
type CommunityFilter = 'all' | 'projects' | 'activities' | 'support';
type SkillChallengeFilter = 'all' | 'beginner' | 'intermediate' | 'advanced';
type TrendsFilter = 'all' | 'model' | 'content' | 'industry' | 'future';


export default function VisualGenerationPage() {
  const router = useRouter();
  const heroImage = placeholderImages.skills['visual-generation'];
  
  const [activeBeginnerFilter, setActiveBeginnerFilter] = useState<BeginnerFilter>('all');
  const [activeMiniProjectFilter, setActiveMiniProjectFilter] = useState<MiniProjectFilter>('all');
  const [activeToolsFilter, setActiveToolsFilter] = useState<ToolsFilter>('all');
  const [activeCaseStudyFilter, setActiveCaseStudyFilter] = useState<CaseStudyFilter>('all');
  const [activeCommunityFilter, setActiveCommunityFilter] = useState<CommunityFilter>('all');
  const [activeSkillChallengeFilter, setActiveSkillChallengeFilter] = useState<SkillChallengeFilter>('all');
  const [activeTrendsFilter, setActiveTrendsFilter] = useState<TrendsFilter>('all');

  const getNotesForCategory = (category: string, filter: string) => {
    const allNotes = notes.filter(note => note.category === category);
    if (filter === 'all') {
      return allNotes;
    }
    return allNotes.filter(note => note.subCategory === filter);
  }

  const getFilteredToolsCourses = () => {
    const allToolsCourses = courses.filter(course => course.category === 'tools-needed-vg');
    if (activeToolsFilter === 'all') {
      return allToolsCourses;
    }
    return allToolsCourses.filter(course => course.toolCategory === activeToolsFilter);
  }
  
  return (
    <div className="visual-generation-page space-y-12">
       <style jsx global>{`
        .visual-generation-page .icon-gradient {
          background-image: linear-gradient(to bottom, #FFFFFF 45%, #f97316 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
        }
        .visual-generation-page .pill-gradient {
          background-image: radial-gradient(circle, #FFFFFF 8%, #f97316 100%);
        }
        .visual-generation-page .border-accent {
            border-color: #f97316;
        }
        .visual-generation-page .bg-primary {
            background-color: #f97316;
        }
        .visual-generation-page .bg-primary:hover {
            background-color: #f97316;
            opacity: 0.9;
        }
      `}</style>
      
       <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Button variant="ghost" size="icon" className="absolute top-6 left-4 z-10" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6 text-white" />
          <span className="sr-only">Back</span>
        </Button>
        <Image
          src={heroImage.url}
          alt="Visual Generation with AI"
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
           <div className="flex flex-col" style={{lineHeight: '1'}}>
              <h1 className="font-wordmark text-7xl md:text-8xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #f97316 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Video</h1>
              <h1 className="font-wordmark text-7xl md:text-8xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #f97316 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Generation</h1>
           </div>
          <h2 className="font-wordmark text-5xl md:text-6xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #f97316 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>with AI</h2>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Beginner Tutorials</h2>
           <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveBeginnerFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveBeginnerFilter('fundamentals')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'fundamentals' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> AI Creation Fundamentals </Button>
              <Button onClick={() => setActiveBeginnerFilter('comparison')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'comparison' && "pill-gradient text-black border-transparent font-semibold")}> <BarChart3 className="mr-2 h-4 w-4" /> Model Comparison Basics </Button>
              <Button onClick={() => setActiveBeginnerFilter('prompts')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'prompts' && "pill-gradient text-black border-transparent font-semibold")}> <Mic className="mr-2 h-4 w-4" /> Understanding Prompts </Button>
              <Button onClick={() => setActiveBeginnerFilter('workflow')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'workflow' && "pill-gradient text-black border-transparent font-semibold")}> <WorkflowIcon className="mr-2 h-4 w-4" /> Beginner Workflow Skills </Button>
              <Button onClick={() => setActiveBeginnerFilter('controls')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'controls' && "pill-gradient text-black border-transparent font-semibold")}> <Gamepad className="mr-2 h-4 w-4" /> Beginner Controls </Button>
            </div>
            <ContentCarousel
              key="beginner-tutorials-vg-carousel"
              title=""
              items={getNotesForCategory('beginner-tutorials-vg', activeBeginnerFilter)}
              itemType="note"
              selectedSkills={['Visual Generation']}
            />
        </section>

         <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Tools Needed</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveToolsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveToolsFilter('primary-video')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'primary-video' && "pill-gradient text-black border-transparent font-semibold")}> <Film className="mr-2 h-4 w-4" /> Primary Video Models </Button>
                <Button onClick={() => setActiveToolsFilter('primary-image')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'primary-image' && "pill-gradient text-black border-transparent font-semibold")}> <ImageIcon className="mr-2 h-4 w-4" /> Primary Image Models </Button>
                <Button onClick={() => setActiveToolsFilter('support')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'support' && "pill-gradient text-black border-transparent font-semibold")}> <Wrench className="mr-2 h-4 w-4" /> Support Tools </Button>
                <Button onClick={() => setActiveToolsFilter('reference')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'reference' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Reference Tools </Button>
                <Button onClick={() => setActiveToolsFilter('hardware')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'hardware' && "pill-gradient text-black border-transparent font-semibold")}> <Cpu className="mr-2 h-4 w-4" /> Hardware/Software </Button>
            </div>
            <CircleCardCarousel
              key="tools-needed-vg-carousel"
              title=""
              courses={getFilteredToolsCourses()}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Mini Projects</h2>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveMiniProjectFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveMiniProjectFilter('beginner')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'beginner' && "pill-gradient text-black border-transparent font-semibold")}> <Rocket className="mr-2 h-4 w-4" /> Beginner </Button>
              <Button onClick={() => setActiveMiniProjectFilter('intermediate')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'intermediate' && "pill-gradient text-black border-transparent font-semibold")}> <DraftingCompass className="mr-2 h-4 w-4" /> Intermediate </Button>
              <Button onClick={() => setActiveMiniProjectFilter('advanced')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'advanced' && "pill-gradient text-black border-transparent font-semibold")}> <Trophy className="mr-2 h-4 w-4" /> Advanced </Button>
          </div>
          <ContentCarousel
            key="mini-projects-vg-carousel"
            title=""
            items={getNotesForCategory('mini-projects-vg', activeMiniProjectFilter)}
            itemType="note"
            selectedSkills={['Visual Generation']}
          />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Case Studies</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCaseStudyFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCaseStudyFilter('creator')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'creator' && "pill-gradient text-black border-transparent font-semibold")}> <Star className="mr-2 h-4 w-4" /> Creator Success Examples </Button>
                <Button onClick={() => setActiveCaseStudyFilter('industry')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'industry' && "pill-gradient text-black border-transparent font-semibold")}> <Briefcase className="mr-2 h-4 w-4" /> Industry-Level Case Studies </Button>
                <Button onClick={() => setActiveCaseStudyFilter('technical')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'technical' && "pill-gradient text-black border-transparent font-semibold")}> <Code className="mr-2 h-4 w-4" /> Technical Case Studies </Button>
            </div>
            <ContentCarousel
              key="case-studies-vg-carousel"
              title=""
              items={getNotesForCategory('case-studies-vg', activeCaseStudyFilter)}
              itemType="note"
              selectedSkills={['Visual Generation']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Community Creations</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCommunityFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCommunityFilter('projects')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'projects' && "pill-gradient text-black border-transparent font-semibold")}> <Folder className="mr-2 h-4 w-4" /> User Projects </Button>
                <Button onClick={() => setActiveCommunityFilter('activities')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'activities' && "pill-gradient text-black border-transparent font-semibold")}> <Users2 className="mr-2 h-4 w-4" /> Collaborative Activities </Button>
                <Button onClick={() => setActiveCommunityFilter('support')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'support' && "pill-gradient text-black border-transparent font-semibold")}> <Heart className="mr-2 h-4 w-4" /> Support & Interaction </Button>
            </div>
            <ContentCarousel
              key="community-creations-vg-carousel"
              title=""
              items={getNotesForCategory('community-creations-vg', activeCommunityFilter)}
              itemType="note"
              selectedSkills={['Visual Generation']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Skill Challenges</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveSkillChallengeFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('beginner')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'beginner' && "pill-gradient text-black border-transparent font-semibold")}> <Rocket className="mr-2 h-4 w-4" /> Beginner </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('intermediate')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'intermediate' && "pill-gradient text-black border-transparent font-semibold")}> <DraftingCompass className="mr-2 h-4 w-4" /> Intermediate </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('advanced')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'advanced' && "pill-gradient text-black border-transparent font-semibold")}> <Trophy className="mr-2 h-4 w-4" /> Advanced </Button>
            </div>
            <ContentCarousel
              key="skill-challenges-vg-carousel"
              title=""
              items={getNotesForCategory('skill-challenges-vg', activeSkillChallengeFilter)}
              itemType="note"
              selectedSkills={['Visual Generation']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Trends & Updates</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveTrendsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveTrendsFilter('model')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'model' && "pill-gradient text-black border-transparent font-semibold")}> <LineChart className="mr-2 h-4 w-4" /> AI Video Model Trends </Button>
                <Button onClick={() => setActiveTrendsFilter('content')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'content' && "pill-gradient text-black border-transparent font-semibold")}> <ImageIcon className="mr-2 h-4 w-4" /> Content Trends </Button>
                <Button onClick={() => setActiveTrendsFilter('industry')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'industry' && "pill-gradient text-black border-transparent font-semibold")}> <Briefcase className="mr-2 h-4 w-4" /> Industry Trends </Button>
                <Button onClick={() => setActiveTrendsFilter('future')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'future' && "pill-gradient text-black border-transparent font-semibold")}> <TrendingUpIcon className="mr-2 h-4 w-4" /> Future Trends </Button>
            </div>
            <ContentCarousel
              key="trends-updates-vg-carousel"
              title=""
              items={getNotesForCategory('trends-updates-vg', activeTrendsFilter)}
              itemType="note"
              selectedSkills={['Visual Generation']}
            />
        </section>
      </div>
    </div>
  );
}
