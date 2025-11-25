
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
    BookOpen, LayoutGrid, Cpu, BrainCircuit, Users, BarChart3, TrendingUp, FlaskConical, Lightbulb, Zap, Clock, SearchCheck, Puzzle, Trophy, ArrowLeft, Server, Wrench, Shield, Workflow, FolderKanban, UsersRound, Hand, BarChart, BotMessageSquare, Mailbox, Shapes, MessageSquareHeart, Award, Timer, Target, User, Briefcase, Database, Rocket, DraftingCompass, Layers, Search, Heart, Code, Folder, Users2, LineChart, FileText, Router, Filter, List, Asterisk, Languages, Settings, Bot, HardDrive, Video, Mic, PenTool, GitBranch, Laptop
} from 'lucide-react';
import { useRouter } from 'next/navigation';

type BeginnerFilter = 'all' | 'what-are-ai' | 'prompt-engineering' | 'linguistics' | 'interfaces' | 'data-workflow';
type MiniProjectFilter = 'all' | 'writing-language' | 'coding-app' | 'creative' | 'multimodal';
type ToolsFilter = 'all' | 'core-ai' | 'technical' | 'multimodal-tools';
type CaseStudyFilter = 'all' | 'prompting' | 'app-dev' | 'video-analysis' | 'data-workflow' | 'doc-research' | 'reasoning';
type CommunityFilter = 'all' | 'prompt-libraries' | 'coding-projects' | 'multimodal-creativity' | 'workflow-templates';
type SkillChallengeFilter = 'all' | 'prompt-engineering' | 'coding' | 'multimodal' | 'reasoning' | 'creativity';
type TrendsFilter = 'all' | 'model-evolution' | 'workspace-integration' | 'multimodal-explosion' | 'ai-agents' | 'industry-impact';


export default function ContentWritingPage() {
  const router = useRouter();
  const heroImage = placeholderImages.skills['content-writing'];
  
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
    const allToolsCourses = courses.filter(course => course.category === 'tools-needed-cw');
    if (activeToolsFilter === 'all') {
      return allToolsCourses;
    }
    return allToolsCourses.filter(course => course.toolCategory === activeToolsFilter);
  }
  
  return (
    <div className="content-writing-page space-y-12">
       <style jsx global>{`
        .content-writing-page .icon-gradient {
          background-image: linear-gradient(to bottom, #FFFFFF 45%, #22c55e 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
        }
        .content-writing-page .pill-gradient {
          background-image: radial-gradient(circle, #FFFFFF 8%, #22c55e 100%);
        }
        .content-writing-page .border-accent {
            border-color: #22c55e;
        }
        .content-writing-page .bg-primary {
            background-color: #22c55e;
        }
        .content-writing-page .bg-primary:hover {
            background-color: #22c55e;
            opacity: 0.9;
        }
        .content-writing-page .from-purple-600 {
           --tw-gradient-from: #22c55e;
           --tw-gradient-to: rgb(34 197 94 / 0);
        }
         .content-writing-page .to-purple-500 {
           --tw-gradient-to: #22c55e;
        }
      `}</style>
      
       <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Button variant="ghost" size="icon" className="absolute top-6 left-4 z-10" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6 text-white" />
          <span className="sr-only">Back</span>
        </Button>
        <Image
          src={heroImage.url}
          alt="Content Writing with AI"
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
           <div className="flex flex-col" style={{lineHeight: '1'}}>
              <h1 className="font-wordmark text-5xl md:text-6xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #22c55e 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Content Writing</h1>
              <h2 className="font-wordmark text-5xl md:text-6xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #22c55e 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>with AI</h2>
           </div>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Beginner Tutorials</h2>
           <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveBeginnerFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveBeginnerFilter('what-are-ai')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'what-are-ai' && "pill-gradient text-black border-transparent font-semibold")}> <Cpu className="mr-2 h-4 w-4" /> What are these AI models </Button>
              <Button onClick={() => setActiveBeginnerFilter('prompt-engineering')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'prompt-engineering' && "pill-gradient text-black border-transparent font-semibold")}> <PenTool className="mr-2 h-4 w-4" /> Intro to Prompt Engineering </Button>
              <Button onClick={() => setActiveBeginnerFilter('linguistics')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'linguistics' && "pill-gradient text-black border-transparent font-semibold")}> <Languages className="mr-2 h-4 w-4" /> Linguistics Foundations </Button>
              <Button onClick={() => setActiveBeginnerFilter('interfaces')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'interfaces' && "pill-gradient text-black border-transparent font-semibold")}> <Laptop className="mr-2 h-4 w-4" /> Model Interfaces </Button>
              <Button onClick={() => setActiveBeginnerFilter('data-workflow')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'data-workflow' && "pill-gradient text-black border-transparent font-semibold")}> <Workflow className="mr-2 h-4 w-4" /> Beginner Data & Workflow </Button>
            </div>
            <ContentCarousel
              key="beginner-tutorials-cw-carousel"
              title=""
              items={getNotesForCategory('beginner-tutorials-cw', activeBeginnerFilter)}
              itemType="note"
              selectedSkills={['Content Writing']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Mini Projects</h2>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveMiniProjectFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveMiniProjectFilter('writing-language')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'writing-language' && "pill-gradient text-black border-transparent font-semibold")}> <PenTool className="mr-2 h-4 w-4" /> AI Writing & Language </Button>
              <Button onClick={() => setActiveMiniProjectFilter('coding-app')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'coding-app' && "pill-gradient text-black border-transparent font-semibold")}> <Code className="mr-2 h-4 w-4" /> Coding & App </Button>
              <Button onClick={() => setActiveMiniProjectFilter('creative')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'creative' && "pill-gradient text-black border-transparent font-semibold")}> <Lightbulb className="mr-2 h-4 w-4" /> Creative Projects </Button>
              <Button onClick={() => setActiveMiniProjectFilter('multimodal')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'multimodal' && "pill-gradient text-black border-transparent font-semibold")}> <Mic className="mr-2 h-4 w-4" /> Multimodal Projects </Button>
          </div>
          <ContentCarousel
            key="mini-projects-cw-carousel"
            title=""
            items={getNotesForCategory('mini-projects-cw', activeMiniProjectFilter)}
            itemType="note"
            selectedSkills={['Content Writing']}
          />
        </section>

         <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Tools Needed</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveToolsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveToolsFilter('core-ai')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'core-ai' && "pill-gradient text-black border-transparent font-semibold")}> <Cpu className="mr-2 h-4 w-4" /> Core AI Tools </Button>
                <Button onClick={() => setActiveToolsFilter('technical')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'technical' && "pill-gradient text-black border-transparent font-semibold")}> <Wrench className="mr-2 h-4 w-4" /> Technical Tools </Button>
                <Button onClick={() => setActiveToolsFilter('multimodal-tools')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'multimodal-tools' && "pill-gradient text-black border-transparent font-semibold")}> <Video className="mr-2 h-4 w-4" /> Multimodal Tools </Button>
            </div>
            <CircleCardCarousel
              key="tools-needed-cw-carousel"
              title=""
              courses={getFilteredToolsCourses()}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Case Studies</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCaseStudyFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCaseStudyFilter('prompting')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'prompting' && "pill-gradient text-black border-transparent font-semibold")}> <PenTool className="mr-2 h-4 w-4" /> Prompting Case Study </Button>
                <Button onClick={() => setActiveCaseStudyFilter('app-dev')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'app-dev' && "pill-gradient text-black border-transparent font-semibold")}> <Code className="mr-2 h-4 w-4" /> App Dev Case Study </Button>
                <Button onClick={() => setActiveCaseStudyFilter('video-analysis')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'video-analysis' && "pill-gradient text-black border-transparent font-semibold")}> <Video className="mr-2 h-4 w-4" /> Video Analysis Case Study </Button>
                <Button onClick={() => setActiveCaseStudyFilter('data-workflow')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'data-workflow' && "pill-gradient text-black border-transparent font-semibold")}> <Workflow className="mr-2 h-4 w-4" /> Data Workflow Case Study </Button>
                <Button onClick={() => setActiveCaseStudyFilter('doc-research')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'doc-research' && "pill-gradient text-black border-transparent font-semibold")}> <FileText className="mr-2 h-4 w-4" /> Long-Document Research </Button>
                <Button onClick={() => setActiveCaseStudyFilter('reasoning')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'reasoning' && "pill-gradient text-black border-transparent font-semibold")}> <BrainCircuit className="mr-2 h-4 w-4" /> Reasoning Comparison </Button>
            </div>
            <ContentCarousel
              key="case-studies-cw-carousel"
              title=""
              items={getNotesForCategory('case-studies-cw', activeCaseStudyFilter)}
              itemType="note"
              selectedSkills={['Content Writing']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Community Creations</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCommunityFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCommunityFilter('prompt-libraries')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'prompt-libraries' && "pill-gradient text-black border-transparent font-semibold")}> <Folder className="mr-2 h-4 w-4" /> Prompt Libraries </Button>
                <Button onClick={() => setActiveCommunityFilter('coding-projects')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'coding-projects' && "pill-gradient text-black border-transparent font-semibold")}> <Code className="mr-2 h-4 w-4" /> Coding Projects </Button>
                <Button onClick={() => setActiveCommunityFilter('multimodal-creativity')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'multimodal-creativity' && "pill-gradient text-black border-transparent font-semibold")}> <Mic className="mr-2 h-4 w-4" /> Multimodal Creativity </Button>
                <Button onClick={() => setActiveCommunityFilter('workflow-templates')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'workflow-templates' && "pill-gradient text-black border-transparent font-semibold")}> <Workflow className="mr-2 h-4 w-4" /> Workflow Templates </Button>
            </div>
            <ContentCarousel
              key="community-creations-cw-carousel"
              title=""
              items={getNotesForCategory('community-creations-cw', activeCommunityFilter)}
              itemType="note"
              selectedSkills={['Content Writing']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Skill Challenges</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveSkillChallengeFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('prompt-engineering')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'prompt-engineering' && "pill-gradient text-black border-transparent font-semibold")}> <PenTool className="mr-2 h-4 w-4" /> Prompt Engineering </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('coding')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'coding' && "pill-gradient text-black border-transparent font-semibold")}> <Code className="mr-2 h-4 w-4" /> Coding Challenges </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('multimodal')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'multimodal' && "pill-gradient text-black border-transparent font-semibold")}> <Mic className="mr-2 h-4 w-4" /> Multimodal Challenges </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('reasoning')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'reasoning' && "pill-gradient text-black border-transparent font-semibold")}> <BrainCircuit className="mr-2 h-4 w-4" /> Reasoning Challenges </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('creativity')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'creativity' && "pill-gradient text-black border-transparent font-semibold")}> <Lightbulb className="mr-2 h-4 w-4" /> Creativity Challenges </Button>
            </div>
            <ContentCarousel
              key="skill-challenges-cw-carousel"
              title=""
              items={getNotesForCategory('skill-challenges-cw', activeSkillChallengeFilter)}
              itemType="note"
              selectedSkills={['Content Writing']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Trends & Updates</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveTrendsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveTrendsFilter('model-evolution')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'model-evolution' && "pill-gradient text-black border-transparent font-semibold")}> <Cpu className="mr-2 h-4 w-4" /> AI Model Evolution </Button>
                <Button onClick={() => setActiveTrendsFilter('workspace-integration')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'workspace-integration' && "pill-gradient text-black border-transparent font-semibold")}> <Briefcase className="mr-2 h-4 w-4" /> AI + Workspace Integration </Button>
                <Button onClick={() => setActiveTrendsFilter('multimodal-explosion')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'multimodal-explosion' && "pill-gradient text-black border-transparent font-semibold")}> <Mic className="mr-2 h-4 w-4" /> Multimodal Explosion </Button>
                <Button onClick={() => setActiveTrendsFilter('ai-agents')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'ai-agents' && "pill-gradient text-black border-transparent font-semibold")}> <Bot className="mr-2 h-4 w-4" /> Rise of AI Agents </Button>
                <Button onClick={() => setActiveTrendsFilter('industry-impact')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'industry-impact' && "pill-gradient text-black border-transparent font-semibold")}> <TrendingUp className="mr-2 h-4 w-4" /> Industry Impact </Button>
            </div>
            <ContentCarousel
              key="trends-updates-cw-carousel"
              title=""
              items={getNotesForCategory('trends-updates-cw', activeTrendsFilter)}
              itemType="note"
              selectedSkills={['Content Writing']}
            />
        </section>
      </div>
    </div>
  );
}

    