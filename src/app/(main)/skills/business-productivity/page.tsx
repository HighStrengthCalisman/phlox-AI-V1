
'use client';

import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { ContentCarousel } from '@/components/home/ContentCarousel';
import { courses, notes, skills } from '@/lib/data';
import { CircleCardCarousel } from '@/components/shared/CircleCardCarousel';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { 
    BookOpen, LayoutGrid, Cpu, BrainCircuit, Users, BarChart3, TrendingUp, FlaskConical, Lightbulb, Zap, Clock, SearchCheck, Puzzle, Trophy, ArrowLeft, Server, Wrench, Shield, Workflow, FolderKanban, UsersRound, Hand, BarChart, BotMessageSquare, Mailbox, Shapes, MessageSquareHeart, Award, Timer, Target, User, Briefcase, Database, Rocket, DraftingCompass, Layers, Search, Heart, Code, Folder, Users2, LineChart, FileText, Router, Filter, List, Asterisk, Languages, Settings, Bot, HardDrive, Video, Mic, PenTool, GitBranch, Laptop, Megaphone, Palette, File, Star, Milestone, ThumbsUp, Sparkles, BookCopy, TestTube, Share2, MessageSquare, Camera, Link, DollarSign, Building, Package, Edit, BarChart2
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { Skill } from '@/lib/types';

type BeginnerFilter = 'all' | 'why-2025' | 'biz-learning' | 'career-pivot';
type MiniProjectFilter = 'all' | 'evaluation' | 'ideation' | 'monetization' | 'planning' | 'gtm';
type ToolsFilter = 'all' | 'ai-chat' | 'no-code' | 'website' | 'crm' | 'pm' | 'marketing' | 'social' | 'analytics' | 'community' | 'payment' | 'email' | 'knowledge';
type CaseStudyFilter = 'all';
type CommunityFilter = 'all';
type SkillChallengeFilter = 'all';
type TrendsFilter = 'all';


export default function BusinessProductivityPage() {
  const router = useRouter();
  const skill = skills.find(s => s.id === 'business-productivity') as Skill | undefined;
  // @ts-ignore
  const heroImage = placeholderImages.skills['business-productivity'];
  
  const [activeBeginnerFilter, setActiveBeginnerFilter] = useState<BeginnerFilter>('all');
  const [activeMiniProjectFilter, setActiveMiniProjectFilter] = useState<MiniProjectFilter>('all');
  const [activeToolsFilter, setActiveToolsFilter] = useState<ToolsFilter>('all');
  const [activeCaseStudyFilter, setActiveCaseStudyFilter] = useState<CaseStudyFilter>('all');
  const [activeCommunityFilter, setActiveCommunityFilter] = useState<CommunityFilter>('all');
  const [activeSkillChallengeFilter, setActiveSkillChallengeFilter] = useState<SkillChallengeFilter>('all');
  const [activeTrendsFilter, setActiveTrendsFilter] = useState<TrendsFilter>('all');

  if (!skill) {
    return null; // Or some fallback UI
  }
  
  const titleStyle = {
    background: `linear-gradient(to bottom, #FFFFFF 45%, ${skill.gradient.to} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  const getNotesForCategory = (category: string, filter: string) => {
    const allNotes = notes.filter(note => note.category === category);
    if (filter === 'all') {
      return allNotes;
    }
    return allNotes.filter(note => note.subCategory === filter);
  }

  const getFilteredToolsCourses = () => {
    const allToolsCourses = courses.filter(course => course.category === 'tools-needed-biz');
    if (activeToolsFilter === 'all') {
      return allToolsCourses;
    }
    return allToolsCourses.filter(course => course.toolCategory === activeToolsFilter);
  }

  return (
    <div className="business-productivity-page space-y-12">
       <style jsx global>{`
        .business-productivity-page .icon-gradient {
          background-image: linear-gradient(to bottom, #FFFFFF 45%, ${skill.gradient.to} 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
        }
        .business-productivity-page .pill-gradient {
          background-image: radial-gradient(circle, #FFFFFF 8%, ${skill.gradient.to} 100%);
        }
        .business-productivity-page .border-accent {
            border-color: ${skill.gradient.to};
        }
        .business-productivity-page .bg-primary {
            background-color: ${skill.gradient.to};
        }
        .business-productivity-page .bg-primary:hover {
            background-color: ${skill.gradient.to};
            opacity: 0.9;
        }
        .business-productivity-page .from-purple-600 {
           --tw-gradient-from: ${skill.gradient.to};
           --tw-gradient-to: rgb(163 230 53 / 0);
        }
         .business-productivity-page .to-purple-500 {
           --tw-gradient-to: ${skill.gradient.to};
        }
      `}</style>
      
       <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Button variant="ghost" size="icon" className="absolute top-6 left-4 z-10" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6 text-white" />
          <span className="sr-only">Back</span>
        </Button>
        <Image
          src={heroImage.url}
          alt={skill.name}
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
            <h1 className="text-6xl md:text-7xl font-wordmark" style={titleStyle}>AI in Business</h1>
            <h1 className="text-6xl md:text-7xl font-wordmark" style={titleStyle}>& Productivity</h1>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Beginner-Friendly Tutorials</h2>
           <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveBeginnerFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveBeginnerFilter('why-2025')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'why-2025' && "pill-gradient text-black border-transparent font-semibold")}> <Star className="mr-2 h-4 w-4" /> Why 2025 </Button>
              <Button onClick={() => setActiveBeginnerFilter('biz-learning')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'biz-learning' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Business Learning </Button>
              <Button onClick={() => setActiveBeginnerFilter('career-pivot')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'career-pivot' && "pill-gradient text-black border-transparent font-semibold")}> <Briefcase className="mr-2 h-4 w-4" /> Career Pivot </Button>
            </div>
            <ContentCarousel
              key={`beginner-tutorials-biz-${activeBeginnerFilter}`}
              title=""
              items={getNotesForCategory('beginner-tutorials-biz', activeBeginnerFilter)}
              itemType="note"
              selectedSkills={['AI in Business & Productivity']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Mini Projects</h2>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveMiniProjectFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveMiniProjectFilter('evaluation')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'evaluation' && "pill-gradient text-black border-transparent font-semibold")}> <SearchCheck className="mr-2 h-4 w-4" /> Evaluation </Button>
              <Button onClick={() => setActiveMiniProjectFilter('ideation')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'ideation' && "pill-gradient text-black border-transparent font-semibold")}> <Lightbulb className="mr-2 h-4 w-4" /> Ideation </Button>
              <Button onClick={() => setActiveMiniProjectFilter('monetization')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'monetization' && "pill-gradient text-black border-transparent font-semibold")}> <DollarSign className="mr-2 h-4 w-4" /> Monetization </Button>
              <Button onClick={() => setActiveMiniProjectFilter('planning')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'planning' && "pill-gradient text-black border-transparent font-semibold")}> <FileText className="mr-2 h-4 w-4" /> Planning </Button>
              <Button onClick={() => setActiveMiniProjectFilter('gtm')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'gtm' && "pill-gradient text-black border-transparent font-semibold")}> <Rocket className="mr-2 h-4 w-4" /> Go-To-Market </Button>
          </div>
          <ContentCarousel
            key={`mini-projects-biz-${activeMiniProjectFilter}`}
            title=""
            items={getNotesForCategory('mini-projects-biz', activeMiniProjectFilter)}
            itemType="note"
            selectedSkills={['AI in Business & Productivity']}
          />
        </section>

         <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Tools Needed</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveToolsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveToolsFilter('ai-chat')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'ai-chat' && "pill-gradient text-black border-transparent font-semibold")}> <BotMessageSquare className="mr-2 h-4 w-4" /> AI Chat </Button>
                <Button onClick={() => setActiveToolsFilter('no-code')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'no-code' && "pill-gradient text-black border-transparent font-semibold")}> <Puzzle className="mr-2 h-4 w-4" /> No-Code </Button>
                <Button onClick={() => setActiveToolsFilter('website')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'website' && "pill-gradient text-black border-transparent font-semibold")}> <Laptop className="mr-2 h-4 w-4" /> Website </Button>
                <Button onClick={() => setActiveToolsFilter('crm')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'crm' && "pill-gradient text-black border-transparent font-semibold")}> <Users className="mr-2 h-4 w-4" /> CRM </Button>
                <Button onClick={() => setActiveToolsFilter('pm')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'pm' && "pill-gradient text-black border-transparent font-semibold")}> <List className="mr-2 h-4 w-4" /> Project Mgmt </Button>
                <Button onClick={() => setActiveToolsFilter('marketing')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'marketing' && "pill-gradient text-black border-transparent font-semibold")}> <Megaphone className="mr-2 h-4 w-4" /> Marketing </Button>
                <Button onClick={() => setActiveToolsFilter('social')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'social' && "pill-gradient text-black border-transparent font-semibold")}> <ThumbsUp className="mr-2 h-4 w-4" /> Social </Button>
                <Button onClick={() => setActiveToolsFilter('analytics')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'analytics' && "pill-gradient text-black border-transparent font-semibold")}> <BarChart3 className="mr-2 h-4 w-4" /> Analytics </Button>
                <Button onClick={() => setActiveToolsFilter('community')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'community' && "pill-gradient text-black border-transparent font-semibold")}> <Users2 className="mr-2 h-4 w-4" /> Community </Button>
                <Button onClick={() => setActiveToolsFilter('payment')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'payment' && "pill-gradient text-black border-transparent font-semibold")}> <DollarSign className="mr-2 h-4 w-4" /> Payment </Button>
                <Button onClick={() => setActiveToolsFilter('email')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'email' && "pill-gradient text-black border-transparent font-semibold")}> <Mailbox className="mr-2 h-4 w-4" /> Email </Button>
                <Button onClick={() => setActiveToolsFilter('knowledge')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'knowledge' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Knowledge </Button>
            </div>
            <CircleCardCarousel
              key="tools-needed-biz-carousel"
              title=""
              courses={getFilteredToolsCourses()}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Case Studies</h2>
            <ContentCarousel
              key="case-studies-biz-carousel"
              title=""
              items={getNotesForCategory('case-studies-biz', activeCaseStudyFilter)}
              itemType="note"
              selectedSkills={['AI in Business & Productivity']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Community Creations</h2>
            <ContentCarousel
              key="community-creations-biz-carousel"
              title=""
              items={getNotesForCategory('community-creations-biz', activeCommunityFilter)}
              itemType="note"
              selectedSkills={['AI in Business & Productivity']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Skill Challenges</h2>
            <ContentCarousel
              key="skill-challenges-biz-carousel"
              title=""
              items={getNotesForCategory('skill-challenges-biz', activeSkillChallengeFilter)}
              itemType="note"
              selectedSkills={['AI in Business & Productivity']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Trends & Updates</h2>
            <ContentCarousel
              key="trends-updates-biz-carousel"
              title=""
              items={getNotesForCategory('trends-updates-biz', activeTrendsFilter)}
              itemType="note"
              selectedSkills={['AI in Business & Productivity']}
            />
        </section>
      </div>
    </div>
  );
}

    