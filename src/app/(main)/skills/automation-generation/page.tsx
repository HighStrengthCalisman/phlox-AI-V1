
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
    BookOpen, LayoutGrid, Cpu, BrainCircuit, Users, BarChart3, TrendingUp, FlaskConical, Lightbulb, Zap, Clock, SearchCheck, Puzzle, Trophy, ArrowLeft, Server, Wrench, Shield, Workflow, FolderKanban, UsersRound, Hand, BarChart, BotMessageSquare, Mailbox, Shapes, MessageSquareHeart, Award, Timer, Target, User, Briefcase, Database, Rocket, DraftingCompass, Layers, Search, Heart, Code, Folder, Users2, LineChart, FileText, Router, Filter, List, Asterisk
} from 'lucide-react';
import { useRouter } from 'next/navigation';

type BeginnerFilter = 'all' | 'foundations' | 'essentials' | 'modules';
type MiniProjectFilter = 'all' | 'starter';
type ToolsFilter = 'all' | 'core' | 'services' | 'essentials' | 'analytics';
type CaseStudyFilter = 'all' | 'youtube' | 'whatsapp' | 'resume' | 'lead';
type CommunityFilter = 'all' | 'resources' | 'collections';
type SkillChallengeFilter = 'all' | 'beginner' | 'intermediate' | 'advanced';
type TrendsFilter = 'all' | 'ai-driven' | 'platform' | 'industry';


export default function AutomationGenerationPage() {
  const router = useRouter();
  const heroImage = placeholderImages.skills['automation-generation'];
  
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
    const allToolsCourses = courses.filter(course => course.category === 'tools-needed-ag');
    if (activeToolsFilter === 'all') {
      return allToolsCourses;
    }
    return allToolsCourses.filter(course => course.toolCategory === activeToolsFilter);
  }
  
  return (
    <div className="automation-generation-page space-y-12">
       <style jsx global>{`
        .automation-generation-page .icon-gradient {
          background-image: linear-gradient(to bottom, #FFFFFF 45%, #0ea5e9 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
        }
        .automation-generation-page .pill-gradient {
          background-image: radial-gradient(circle, #FFFFFF 8%, #0ea5e9 100%);
        }
        .automation-generation-page .border-accent {
            border-color: #0ea5e9;
        }
        .automation-generation-page .bg-primary {
            background-color: #0ea5e9;
        }
        .automation-generation-page .bg-primary:hover {
            background-color: #0ea5e9;
            opacity: 0.9;
        }
        .automation-generation-page .from-purple-600 {
           --tw-gradient-from: #0ea5e9;
           --tw-gradient-to: rgb(14 165 233 / 0);
        }
         .automation-generation-page .to-purple-500 {
           --tw-gradient-to: #0ea5e9;
        }
      `}</style>
      
       <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Button variant="ghost" size="icon" className="absolute top-6 left-4 z-10" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6 text-white" />
          <span className="sr-only">Back</span>
        </Button>
        <Image
          src={heroImage.url}
          alt="Automation Generation"
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
           <div className="flex flex-col" style={{lineHeight: '1'}}>
              <h1 className="font-wordmark text-6xl md:text-7xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #0ea5e9 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Automation</h1>
              <h1 className="font-wordmark text-6xl md:text-7xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #0ea5e9 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Generation</h1>
           </div>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Beginner Tutorials</h2>
           <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveBeginnerFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveBeginnerFilter('foundations')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'foundations' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Foundations & Intro </Button>
              <Button onClick={() => setActiveBeginnerFilter('essentials')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'essentials' && "pill-gradient text-black border-transparent font-semibold")}> <Wrench className="mr-2 h-4 w-4" /> Essential Fundamentals </Button>
              <Button onClick={() => setActiveBeginnerFilter('modules')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'modules' && "pill-gradient text-black border-transparent font-semibold")}> <Puzzle className="mr-2 h-4 w-4" /> Beginner Modules </Button>
            </div>
            <ContentCarousel
              key="beginner-tutorials-ag-carousel"
              title=""
              items={getNotesForCategory('beginner-tutorials-ag', activeBeginnerFilter)}
              itemType="note"
              selectedSkills={['Automation Generation']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Mini Projects</h2>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveMiniProjectFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveMiniProjectFilter('starter')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'starter' && "pill-gradient text-black border-transparent font-semibold")}> <Rocket className="mr-2 h-4 w-4" /> Simple Starter Automations </Button>
          </div>
          <ContentCarousel
            key="mini-projects-ag-carousel"
            title=""
            items={getNotesForCategory('mini-projects-ag', activeMiniProjectFilter)}
            itemType="note"
            selectedSkills={['Automation Generation']}
          />
        </section>

         <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Tools Needed</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveToolsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveToolsFilter('core')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'core' && "pill-gradient text-black border-transparent font-semibold")}> <Server className="mr-2 h-4 w-4" /> Core Tools </Button>
                <Button onClick={() => setActiveToolsFilter('services')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'services' && "pill-gradient text-black border-transparent font-semibold")}> <Briefcase className="mr-2 h-4 w-4" /> Standards & Concepts </Button>
            </div>
            <CircleCardCarousel
              key="tools-needed-ag-carousel"
              title=""
              courses={getFilteredToolsCourses()}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Case Studies</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCaseStudyFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCaseStudyFilter('youtube')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'youtube' && "pill-gradient text-black border-transparent font-semibold")}> <Users className="mr-2 h-4 w-4" /> YouTube Competitor Tracker </Button>
                <Button onClick={() => setActiveCaseStudyFilter('whatsapp')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'whatsapp' && "pill-gradient text-black border-transparent font-semibold")}> <BotMessageSquare className="mr-2 h-4 w-4" /> AI WhatsApp Chatbot </Button>
                <Button onClick={() => setActiveCaseStudyFilter('panic')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'panic' && "pill-gradient text-black border-transparent font-semibold")}> <Shield className="mr-2 h-4 w-4" /> WhatsApp Panic App </Button>
                <Button onClick={() => setActiveCaseStudyFilter('resume')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'resume' && "pill-gradient text-black border-transparent font-semibold")}> <FileText className="mr-2 h-4 w-4" /> Resume Processing </Button>
                <Button onClick={() => setActiveCaseStudyFilter('lead')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'lead' && "pill-gradient text-black border-transparent font-semibold")}> <User className="mr-2 h-4 w-4" /> AI Lead Research </Button>
            </div>
            <ContentCarousel
              key="case-studies-ag-carousel"
              title=""
              items={getNotesForCategory('case-studies-ag', activeCaseStudyFilter)}
              itemType="note"
              selectedSkills={['Automation Generation']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Community Creations</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCommunityFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCommunityFilter('resources')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'resources' && "pill-gradient text-black border-transparent font-semibold")}> <Folder className="mr-2 h-4 w-4" /> Shared Resources </Button>
                <Button onClick={() => setActiveCommunityFilter('collections')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'collections' && "pill-gradient text-black border-transparent font-semibold")}> <List className="mr-2 h-4 w-4" /> Public Workflow Collections </Button>
            </div>
            <ContentCarousel
              key="community-creations-ag-carousel"
              title=""
              items={getNotesForCategory('community-creations-ag', activeCommunityFilter)}
              itemType="note"
              selectedSkills={['Automation Generation']}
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
              key="skill-challenges-ag-carousel"
              title=""
              items={getNotesForCategory('skill-challenges-ag', activeSkillChallengeFilter)}
              itemType="note"
              selectedSkills={['Automation Generation']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Trends & Updates</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveTrendsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveTrendsFilter('ai-driven')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'ai-driven' && "pill-gradient text-black border-transparent font-semibold")}> <BrainCircuit className="mr-2 h-4 w-4" /> AI-Driven Automation </Button>
                <Button onClick={() => setActiveTrendsFilter('platform')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'platform' && "pill-gradient text-black border-transparent font-semibold")}> <Server className="mr-2 h-4 w-4" /> No-Code Platform Trends </Button>
                <Button onClick={() => setActiveTrendsFilter('industry')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'industry' && "pill-gradient text-black border-transparent font-semibold")}> <TrendingUp className="mr-2 h-4 w-4" /> Industry Shifts </Button>
            </div>
            <ContentCarousel
              key="trends-updates-ag-carousel"
              title=""
              items={getNotesForCategory('trends-updates-ag', activeTrendsFilter)}
              itemType="note"
              selectedSkills={['Automation Generation']}
            />
        </section>
      </div>
    </div>
  );
}
