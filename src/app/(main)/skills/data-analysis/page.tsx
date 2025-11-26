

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
    BookOpen, LayoutGrid, Cpu, BrainCircuit, Users, BarChart3, TrendingUp, FlaskConical, Lightbulb, Zap, Clock, SearchCheck, Puzzle, Trophy, ArrowLeft, Server, Wrench, Shield, Workflow, FolderKanban, UsersRound, Hand, BarChart, BotMessageSquare, Mailbox, Shapes, MessageSquareHeart, Award, Timer, Target, User, Briefcase, Database, Rocket, DraftingCompass, Layers, Search, Heart, Code, Folder, Users2, LineChart, FileText, Router, Filter, List, Asterisk, Languages, Settings, Bot, HardDrive, Video, Mic, PenTool, GitBranch, Laptop, Megaphone, Palette, File, Star, Milestone, ThumbsUp, Sparkles, BookCopy, TestTube, Share2, MessageSquare, Camera
} from 'lucide-react';
import { useRouter } from 'next/navigation';

type BeginnerFilter = 'all' | 'foundations' | 'frameworks' | 'core-skills' | 'spreadsheet-ai';
type MiniProjectFilter = 'all' | 'general-ai' | 'power-bi' | 'spreadsheet-ai-proj';
type ToolsFilter = 'all' | 'ai-models' | 'bi-visualization' | 'programming-analysis' | 'spreadsheet-data' | 'infra-support';
type CaseStudyFilter = 'all';
type CommunityFilter = 'all';
type SkillChallengeFilter = 'all';
type TrendsFilter = 'all';


export default function DataAnalysisPage() {
  const router = useRouter();
  // @ts-ignore
  const heroImage = placeholderImages.skills['data-analysis'];
  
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
    const allToolsCourses = courses.filter(course => course.category === 'tools-needed-da');
    if (activeToolsFilter === 'all') {
      return allToolsCourses;
    }
    return allToolsCourses.filter(course => course.toolCategory === activeToolsFilter);
  }
  
  return (
    <div className="data-analysis-page space-y-12">
       <style jsx global>{`
        .data-analysis-page .icon-gradient {
          background-image: linear-gradient(to bottom, #FFFFFF 45%, #f59e0b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
        }
        .data-analysis-page .pill-gradient {
          background-image: radial-gradient(circle, #FFFFFF 8%, #f59e0b 100%);
        }
        .data-analysis-page .border-accent {
            border-color: #f59e0b;
        }
        .data-analysis-page .bg-primary {
            background-color: #f59e0b;
        }
        .data-analysis-page .bg-primary:hover {
            background-color: #f59e0b;
            opacity: 0.9;
        }
        .data-analysis-page .from-purple-600 {
           --tw-gradient-from: #f59e0b;
           --tw-gradient-to: rgb(245 158 11 / 0);
        }
         .data-analysis-page .to-purple-500 {
           --tw-gradient-to: #f59e0b;
        }
      `}</style>
      
       <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Button variant="ghost" size="icon" className="absolute top-6 left-4 z-10" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6 text-white" />
          <span className="sr-only">Back</span>
        </Button>
        <Image
          src={heroImage.url}
          alt="Data Analysis with AI"
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
           <div className="flex flex-col" style={{lineHeight: '1'}}>
                <h1 className="font-wordmark text-5xl md:text-6xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #f59e0b 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Data Analysis</h1>
                <h2 className="font-wordmark text-5xl md:text-6xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #f59e0b 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>with AI</h2>
           </div>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Beginner Tutorials</h2>
           <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveBeginnerFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveBeginnerFilter('foundations')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'foundations' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Foundations </Button>
              <Button onClick={() => setActiveBeginnerFilter('frameworks')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'frameworks' && "pill-gradient text-black border-transparent font-semibold")}> <Wrench className="mr-2 h-4 w-4" /> Frameworks </Button>
              <Button onClick={() => setActiveBeginnerFilter('core-skills')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'core-skills' && "pill-gradient text-black border-transparent font-semibold")}> <Star className="mr-2 h-4 w-4" /> Core Skills </Button>
              <Button onClick={() => setActiveBeginnerFilter('spreadsheet-ai')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'spreadsheet-ai' && "pill-gradient text-black border-transparent font-semibold")}> <FileText className="mr-2 h-4 w-4" /> Spreadsheet AI </Button>
            </div>
            <ContentCarousel
              key={`beginner-tutorials-da-${activeBeginnerFilter}`}
              title=""
              items={getNotesForCategory('beginner-tutorials-da', activeBeginnerFilter)}
              itemType="note"
              selectedSkills={['Data Analysis with AI']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Mini Projects</h2>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveMiniProjectFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveMiniProjectFilter('general-ai')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'general-ai' && "pill-gradient text-black border-transparent font-semibold")}> <Cpu className="mr-2 h-4 w-4" /> General AI </Button>
              <Button onClick={() => setActiveMiniProjectFilter('power-bi')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'power-bi' && "pill-gradient text-black border-transparent font-semibold")}> <BarChart3 className="mr-2 h-4 w-4" /> Power BI </Button>
              <Button onClick={() => setActiveMiniProjectFilter('spreadsheet-ai-proj')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'spreadsheet-ai-proj' && "pill-gradient text-black border-transparent font-semibold")}> <FileText className="mr-2 h-4 w-4" /> Spreadsheet AI </Button>
          </div>
          <ContentCarousel
            key={`mini-projects-da-${activeMiniProjectFilter}`}
            title=""
            items={getNotesForCategory('mini-projects-da', activeMiniProjectFilter)}
            itemType="note"
            selectedSkills={['Data Analysis with AI']}
          />
        </section>

         <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Tools Needed</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveToolsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveToolsFilter('ai-models')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'ai-models' && "pill-gradient text-black border-transparent font-semibold")}> <Cpu className="mr-2 h-4 w-4" /> AI Models </Button>
                <Button onClick={() => setActiveToolsFilter('bi-visualization')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'bi-visualization' && "pill-gradient text-black border-transparent font-semibold")}> <BarChart3 className="mr-2 h-4 w-4" /> BI & Visualization </Button>
                <Button onClick={() => setActiveToolsFilter('programming-analysis')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'programming-analysis' && "pill-gradient text-black border-transparent font-semibold")}> <Code className="mr-2 h-4 w-4" /> Programming </Button>
                <Button onClick={() => setActiveToolsFilter('spreadsheet-data')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'spreadsheet-data' && "pill-gradient text-black border-transparent font-semibold")}> <FileText className="mr-2 h-4 w-4" /> Spreadsheets </Button>
                <Button onClick={() => setActiveToolsFilter('infra-support')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'infra-support' && "pill-gradient text-black border-transparent font-semibold")}> <Server className="mr-2 h-4 w-4" /> Infrastructure </Button>
            </div>
            <CircleCardCarousel
              key="tools-needed-da-carousel"
              title=""
              courses={getFilteredToolsCourses()}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Case Studies</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCaseStudyFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
            </div>
            <ContentCarousel
              key={`case-studies-da-${activeCaseStudyFilter}`}
              title=""
              items={getNotesForCategory('case-studies-da', activeCaseStudyFilter)}
              itemType="note"
              selectedSkills={['Data Analysis with AI']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Community Creations</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCommunityFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
            </div>
            <ContentCarousel
              key={`community-creations-da-${activeCommunityFilter}`}
              title=""
              items={getNotesForCategory('community-creations-da', activeCommunityFilter)}
              itemType="note"
              selectedSkills={['Data Analysis with AI']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Skill Challenges</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveSkillChallengeFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
            </div>
            <ContentCarousel
              key={`skill-challenges-da-${activeSkillChallengeFilter}`}
              title=""
              items={getNotesForCategory('skill-challenges-da', activeSkillChallengeFilter)}
              itemType="note"
              selectedSkills={['Data Analysis with AI']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Trends & Updates</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveTrendsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
            </div>
            <ContentCarousel
              key={`trends-updates-da-${activeTrendsFilter}`}
              title=""
              items={getNotesForCategory('trends-updates-da', activeTrendsFilter)}
              itemType="note"
              selectedSkills={['Data Analysis with AI']}
            />
        </section>
      </div>
    </div>
  );
}
