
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
    BookOpen, LayoutGrid, Cpu, BrainCircuit, Users, BarChart3, TrendingUp, FlaskConical, Lightbulb, Zap, Clock, SearchCheck, Puzzle, Trophy, ArrowLeft, Server, Wrench, Shield, Workflow, FolderKanban, UsersRound, Hand, BarChart, BotMessageSquare, Mailbox, Shapes, MessageSquareHeart, Award, Timer, Target, User, Briefcase, Database, Rocket, DraftingCompass, Layers, Search, Heart, Code, Folder, Users2, LineChart, FileText, Router, Filter, List, Asterisk, Languages, Settings, Bot, HardDrive, Video, Mic, PenTool, GitBranch, Laptop, Megaphone, Palette, File, Star, Milestone, ThumbsUp, Sparkles, BookCopy, TestTube, Share2, MessageSquare, Camera, Presentation, ImageIcon
} from 'lucide-react';
import { useRouter } from 'next/navigation';

type BeginnerFilter = 'all' | 'ai-in-presentations' | 'ai-in-documents' | 'structuring-narratives' | 'ai-visual-design';
type MiniProjectFilter = 'all' | 'ai-presentations' | 'ai-documents' | 'ai-storytelling' | 'ai-design-polish';
type ToolsFilter = 'all' | 'presentation-design' | 'document-creation' | 'research-analysis' | 'visual-asset-tools';
type CaseStudyFilter = 'all' | 'market-entry' | 'strategy-analysis' | 'executive-communication';
type CommunityFilter = 'all' | 'consulting-decks' | 'startup-growth' | 'student-freelancer' | 'visual-refinement';
type SkillChallengeFilter = 'all' | 'research-analysis' | 'storytelling-structuring' | 'design-visual' | 'executive-polish';
type TrendsFilter = 'all' | 'research-automation' | 'presentation-intelligence' | 'workforce-impact' | 'market-expansion';


export default function PresentationsDocsPage() {
  const router = useRouter();
  // @ts-ignore
  const heroImage = placeholderImages.skills['presentations-docs'];
  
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
    const allToolsCourses = courses.filter(course => course.category === 'tools-needed-pd');
    if (activeToolsFilter === 'all') {
      return allToolsCourses;
    }
    return allToolsCourses.filter(course => course.toolCategory === activeToolsFilter);
  }
  
  return (
    <div className="presentations-docs-page space-y-12">
       <style jsx global>{`
        .presentations-docs-page .icon-gradient {
          background-image: linear-gradient(to bottom, #FFFFFF 45%, #3b82f6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
        }
        .presentations-docs-page .pill-gradient {
          background-image: radial-gradient(circle, #FFFFFF 8%, #3b82f6 100%);
        }
        .presentations-docs-page .border-accent {
            border-color: #3b82f6;
        }
        .presentations-docs-page .bg-primary {
            background-color: #3b82f6;
        }
        .presentations-docs-page .bg-primary:hover {
            background-color: #3b82f6;
            opacity: 0.9;
        }
        .presentations-docs-page .from-purple-600 {
           --tw-gradient-from: #3b82f6;
           --tw-gradient-to: rgb(59 130 246 / 0);
        }
         .presentations-docs-page .to-purple-500 {
           --tw-gradient-to: #3b82f6;
        }
      `}</style>
      
       <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Button variant="ghost" size="icon" className="absolute top-6 left-4 z-10" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6 text-white" />
          <span className="sr-only">Back</span>
        </Button>
        <Image
          src={heroImage.url}
          alt="AI for Presentations & Documents"
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
            <div className="flex flex-col" style={{lineHeight: '1'}}>
                <h1 className="font-wordmark text-5xl md:text-6xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #3b82f6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>AI for</h1>
                <h1 className="font-wordmark text-5xl md:text-6xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #3b82f6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Presentations</h1>
                <h1 className="font-wordmark text-5xl md:text-6xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #3b82f6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>&amp; Documents</h1>
            </div>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Beginner Tutorials</h2>
           <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveBeginnerFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveBeginnerFilter('ai-in-presentations')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'ai-in-presentations' && "pill-gradient text-black border-transparent font-semibold")}> <Presentation className="mr-2 h-4 w-4" /> AI in Presentations </Button>
              <Button onClick={() => setActiveBeginnerFilter('ai-in-documents')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'ai-in-documents' && "pill-gradient text-black border-transparent font-semibold")}> <FileText className="mr-2 h-4 w-4" /> AI in Documents </Button>
              <Button onClick={() => setActiveBeginnerFilter('structuring-narratives')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'structuring-narratives' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Structuring Narratives </Button>
              <Button onClick={() => setActiveBeginnerFilter('ai-visual-design')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'ai-visual-design' && "pill-gradient text-black border-transparent font-semibold")}> <Palette className="mr-2 h-4 w-4" /> AI Visual Design </Button>
            </div>
            <ContentCarousel
              key={`beginner-tutorials-pd-${activeBeginnerFilter}`}
              title=""
              items={getNotesForCategory('beginner-tutorials-pd', activeBeginnerFilter)}
              itemType="note"
              selectedSkills={['AI for Presentations & Documents']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Mini Projects</h2>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveMiniProjectFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveMiniProjectFilter('ai-presentations')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'ai-presentations' && "pill-gradient text-black border-transparent font-semibold")}> <Presentation className="mr-2 h-4 w-4" /> AI Presentations </Button>
              <Button onClick={() => setActiveMiniProjectFilter('ai-documents')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'ai-documents' && "pill-gradient text-black border-transparent font-semibold")}> <FileText className="mr-2 h-4 w-4" /> AI Documents </Button>
              <Button onClick={() => setActiveMiniProjectFilter('ai-storytelling')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'ai-storytelling' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> AI Storytelling </Button>
              <Button onClick={() => setActiveMiniProjectFilter('ai-design-polish')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'ai-design-polish' && "pill-gradient text-black border-transparent font-semibold")}> <Palette className="mr-2 h-4 w-4" /> AI Design & Polish </Button>
          </div>
          <ContentCarousel
            key={`mini-projects-pd-${activeMiniProjectFilter}`}
            title=""
            items={getNotesForCategory('mini-projects-pd', activeMiniProjectFilter)}
            itemType="note"
            selectedSkills={['AI for Presentations & Documents']}
          />
        </section>

         <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Tools Needed</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveToolsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveToolsFilter('presentation-design')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'presentation-design' && "pill-gradient text-black border-transparent font-semibold")}> <Presentation className="mr-2 h-4 w-4" /> Presentation & Design </Button>
                <Button onClick={() => setActiveToolsFilter('document-creation')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'document-creation' && "pill-gradient text-black border-transparent font-semibold")}> <FileText className="mr-2 h-4 w-4" /> Document Creation </Button>
                <Button onClick={() => setActiveToolsFilter('research-analysis')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'research-analysis' && "pill-gradient text-black border-transparent font-semibold")}> <Search className="mr-2 h-4 w-4" /> Research & Analysis </Button>
                <Button onClick={() => setActiveToolsFilter('visual-asset-tools')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'visual-asset-tools' && "pill-gradient text-black border-transparent font-semibold")}> <ImageIcon className="mr-2 h-4 w-4" /> Visual Asset Tools </Button>
            </div>
            <CircleCardCarousel
              key="tools-needed-pd-carousel"
              title=""
              courses={getFilteredToolsCourses()}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Case Studies</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCaseStudyFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCaseStudyFilter('market-entry')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'market-entry' && "pill-gradient text-black border-transparent font-semibold")}> <TrendingUp className="mr-2 h-4 w-4" /> Market Entry & Expansion </Button>
                <Button onClick={() => setActiveCaseStudyFilter('strategy-analysis')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'strategy-analysis' && "pill-gradient text-black border-transparent font-semibold")}> <BrainCircuit className="mr-2 h-4 w-4" /> Strategy & Competitive Analysis </Button>
                <Button onClick={() => setActiveCaseStudyFilter('executive-communication')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'executive-communication' && "pill-gradient text-black border-transparent font-semibold")}> <Briefcase className="mr-2 h-4 w-4" /> Executive Communication </Button>
            </div>
            <ContentCarousel
              key={`case-studies-pd-${activeCaseStudyFilter}`}
              title=""
              items={getNotesForCategory('case-studies-pd', activeCaseStudyFilter)}
              itemType="note"
              selectedSkills={['AI for Presentations & Documents']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Community Creations</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCommunityFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCommunityFilter('consulting-decks')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'consulting-decks' && "pill-gradient text-black border-transparent font-semibold")}> <Briefcase className="mr-2 h-4 w-4" /> Consulting & Strategy Decks </Button>
                <Button onClick={() => setActiveCommunityFilter('startup-growth')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'startup-growth' && "pill-gradient text-black border-transparent font-semibold")}> <Rocket className="mr-2 h-4 w-4" /> Startup & Business Growth </Button>
                <Button onClick={() => setActiveCommunityFilter('student-freelancer')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'student-freelancer' && "pill-gradient text-black border-transparent font-semibold")}> <User className="mr-2 h-4 w-4" /> Student & Freelancer Work </Button>
                <Button onClick={() => setActiveCommunityFilter('visual-refinement')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'visual-refinement' && "pill-gradient text-black border-transparent font-semibold")}> <Palette className="mr-2 h-4 w-4" /> Visual & Executive Refinement </Button>
            </div>
            <ContentCarousel
              key={`community-creations-pd-${activeCommunityFilter}`}
              title=""
              items={getNotesForCategory('community-creations-pd', activeCommunityFilter)}
              itemType="note"
              selectedSkills={['AI for Presentations & Documents']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Skill Challenges</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveSkillChallengeFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('research-analysis')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'research-analysis' && "pill-gradient text-black border-transparent font-semibold")}> <SearchCheck className="mr-2 h-4 w-4" /> Research & Analysis </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('storytelling-structuring')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'storytelling-structuring' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Storytelling & Structuring </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('design-visual')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'design-visual' && "pill-gradient text-black border-transparent font-semibold")}> <Palette className="mr-2 h-4 w-4" /> Design & Visual Quality </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('executive-polish')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'executive-polish' && "pill-gradient text-black border-transparent font-semibold")}> <Briefcase className="mr-2 h-4 w-4" /> Executive-Level Polish </Button>
            </div>
            <ContentCarousel
              key={`skill-challenges-pd-${activeSkillChallengeFilter}`}
              title=""
              items={getNotesForCategory('skill-challenges-pd', activeSkillChallengeFilter)}
              itemType="note"
              selectedSkills={['AI for Presentations & Documents']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Trends & Updates</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveTrendsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveTrendsFilter('research-automation')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'research-automation' && "pill-gradient text-black border-transparent font-semibold")}> <Search className="mr-2 h-4 w-4" /> Research & Strategy Automation </Button>
                <Button onClick={() => setActiveTrendsFilter('presentation-intelligence')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'presentation-intelligence' && "pill-gradient text-black border-transparent font-semibold")}> <Lightbulb className="mr-2 h-4 w-4" /> Presentation Intelligence </Button>
                <Button onClick={() => setActiveTrendsFilter('workforce-impact')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'workforce-impact' && "pill-gradient text-black border-transparent font-semibold")}> <Users className="mr-2 h-4 w-4" /> Workforce & Industry Impact </Button>
                <Button onClick={() => setActiveTrendsFilter('market-expansion')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'market-expansion' && "pill-gradient text-black border-transparent font-semibold")}> <TrendingUp className="mr-2 h-4 w-4" /> Market Expansion & Growth </Button>
            </div>
            <ContentCarousel
              key={`trends-updates-pd-${activeTrendsFilter}`}
              title=""
              items={getNotesForCategory('trends-updates-pd', activeTrendsFilter)}
              itemType="note"
              selectedSkills={['AI for Presentations & Documents']}
            />
        </section>
      </div>
    </div>
  );
}
