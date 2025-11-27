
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

type BeginnerFilter = 'all' | 'foundations' | 'core-ai' | 'knowledge' | 'prompting' | 'deployment' | 'human-ai';
type MiniProjectFilter = 'all' | 'support-automation' | 'data-productivity' | 'commerce-sales' | 'communication-channels' | 'advanced-systems';
type ToolsFilter = 'all' | 'builders' | 'integrations' | 'data-messaging' | 'ai-models' | 'infrastructure';
type CaseStudyFilter = 'all' | 'agencies' | 'process-replacement' | 'enterprise' | 'sales-growth' | 'voice-workflow';
type CommunityFilter = 'all' | 'open-source' | 'education' | 'templates' | 'marketing-messaging' | 'self-hosting';
type SkillChallengeFilter = 'all' | 'no-code' | 'deployment-integrations' | 'agent-engineering' | 'voice-multimodal' | 'infra-cost' | 'analytics-monitoring';
type TrendsFilter = 'all' | 'industry-investment' | 'model-platform' | 'workforce-disruption' | 'agentic-systems' | 'media-voice-eval';


export default function ChatbotCreationPage() {
  const router = useRouter();
  const skill = skills.find(s => s.id === 'chatbot-creation') as Skill | undefined;
  // @ts-ignore
  const heroImage = placeholderImages.skills['chatbot-creation'];
  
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
    const allToolsCourses = courses.filter(course => course.category === 'tools-needed-chatbot');
    if (activeToolsFilter === 'all') {
      return allToolsCourses;
    }
    return allToolsCourses.filter(course => course.toolCategory === activeToolsFilter);
  }

  return (
    <div className="chatbot-creation-page space-y-12">
       <style jsx global>{`
        .chatbot-creation-page .icon-gradient {
          background-image: linear-gradient(to bottom, #FFFFFF 45%, ${skill.gradient.to} 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
        }
        .chatbot-creation-page .pill-gradient {
          background-image: radial-gradient(circle, #FFFFFF 8%, ${skill.gradient.to} 100%);
        }
        .chatbot-creation-page .border-accent {
            border-color: ${skill.gradient.to};
        }
        .chatbot-creation-page .bg-primary {
            background-color: ${skill.gradient.to};
        }
        .chatbot-creation-page .bg-primary:hover {
            background-color: ${skill.gradient.to};
            opacity: 0.9;
        }
        .chatbot-creation-page .from-purple-600 {
           --tw-gradient-from: ${skill.gradient.to};
           --tw-gradient-to: rgb(56 189 248 / 0);
        }
         .chatbot-creation-page .to-purple-500 {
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
            <h1 className="text-5xl md:text-6xl font-wordmark" style={titleStyle}>
              {skill.name}
            </h1>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Beginner Tutorials</h2>
           <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveBeginnerFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveBeginnerFilter('foundations')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'foundations' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Foundations </Button>
              <Button onClick={() => setActiveBeginnerFilter('core-ai')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'core-ai' && "pill-gradient text-black border-transparent font-semibold")}> <Cpu className="mr-2 h-4 w-4" /> Core AI & LLM </Button>
              <Button onClick={() => setActiveBeginnerFilter('knowledge')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'knowledge' && "pill-gradient text-black border-transparent font-semibold")}> <Database className="mr-2 h-4 w-4" /> Knowledge & RAG </Button>
              <Button onClick={() => setActiveBeginnerFilter('prompting')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'prompting' && "pill-gradient text-black border-transparent font-semibold")}> <PenTool className="mr-2 h-4 w-4" /> Prompting </Button>
              <Button onClick={() => setActiveBeginnerFilter('deployment')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'deployment' && "pill-gradient text-black border-transparent font-semibold")}> <Server className="mr-2 h-4 w-4" /> Deployment </Button>
              <Button onClick={() => setActiveBeginnerFilter('human-ai')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'human-ai' && "pill-gradient text-black border-transparent font-semibold")}> <Users className="mr-2 h-4 w-4" /> Human + AI Ops </Button>
            </div>
            <ContentCarousel
              key={`beginner-tutorials-chatbot-${activeBeginnerFilter}`}
              title=""
              items={getNotesForCategory('beginner-tutorials-chatbot', activeBeginnerFilter)}
              itemType="note"
              selectedSkills={['Chatbot Creation']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Mini Projects</h2>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveMiniProjectFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveMiniProjectFilter('support-automation')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'support-automation' && "pill-gradient text-black border-transparent font-semibold")}> <Briefcase className="mr-2 h-4 w-4" /> Business Automation </Button>
              <Button onClick={() => setActiveMiniProjectFilter('data-productivity')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'data-productivity' && "pill-gradient text-black border-transparent font-semibold")}> <BarChart2 className="mr-2 h-4 w-4" /> Data & Productivity </Button>
              <Button onClick={() => setActiveMiniProjectFilter('commerce-sales')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'commerce-sales' && "pill-gradient text-black border-transparent font-semibold")}> <DollarSign className="mr-2 h-4 w-4" /> Commerce & Sales </Button>
              <Button onClick={() => setActiveMiniProjectFilter('communication-channels')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'communication-channels' && "pill-gradient text-black border-transparent font-semibold")}> <MessageSquare className="mr-2 h-4 w-4" /> Communication </Button>
              <Button onClick={() => setActiveMiniProjectFilter('advanced-systems')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'advanced-systems' && "pill-gradient text-black border-transparent font-semibold")}> <GitBranch className="mr-2 h-4 w-4" /> Advanced Systems </Button>
          </div>
          <ContentCarousel
            key={`mini-projects-chatbot-${activeMiniProjectFilter}`}
            title=""
            items={getNotesForCategory('mini-projects-chatbot', activeMiniProjectFilter)}
            itemType="note"
            selectedSkills={['Chatbot Creation']}
          />
        </section>

         <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Tools Needed</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveToolsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveToolsFilter('builders')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'builders' && "pill-gradient text-black border-transparent font-semibold")}> <Wrench className="mr-2 h-4 w-4" /> Chatbot Builders </Button>
                <Button onClick={() => setActiveToolsFilter('integrations')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'integrations' && "pill-gradient text-black border-transparent font-semibold")}> <Package className="mr-2 h-4 w-4" /> Integrations </Button>
                <Button onClick={() => setActiveToolsFilter('data-messaging')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'data-messaging' && "pill-gradient text-black border-transparent font-semibold")}> <Database className="mr-2 h-4 w-4" /> Data & Messaging </Button>
                <Button onClick={() => setActiveToolsFilter('ai-models')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'ai-models' && "pill-gradient text-black border-transparent font-semibold")}> <Cpu className="mr-2 h-4 w-4" /> AI Models </Button>
                <Button onClick={() => setActiveToolsFilter('infrastructure')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'infrastructure' && "pill-gradient text-black border-transparent font-semibold")}> <Server className="mr-2 h-4 w-4" /> Infrastructure </Button>
            </div>
            <CircleCardCarousel
              key="tools-needed-chatbot-carousel"
              title=""
              courses={getFilteredToolsCourses()}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Case Studies</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCaseStudyFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCaseStudyFilter('agencies')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'agencies' && "pill-gradient text-black border-transparent font-semibold")}> <Briefcase className="mr-2 h-4 w-4" /> AI Agencies & Revenue </Button>
                <Button onClick={() => setActiveCaseStudyFilter('process-replacement')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'process-replacement' && "pill-gradient text-black border-transparent font-semibold")}> <Workflow className="mr-2 h-4 w-4" /> Process Replacement </Button>
                <Button onClick={() => setActiveCaseStudyFilter('enterprise')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'enterprise' && "pill-gradient text-black border-transparent font-semibold")}> <Building className="mr-2 h-4 w-4" /> Enterprise & Corporate </Button>
                <Button onClick={() => setActiveCaseStudyFilter('sales-growth')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'sales-growth' && "pill-gradient text-black border-transparent font-semibold")}> <TrendingUp className="mr-2 h-4 w-4" /> Sales & Growth </Button>
                <Button onClick={() => setActiveCaseStudyFilter('voice-workflow')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'voice-workflow' && "pill-gradient text-black border-transparent font-semibold")}> <Mic className="mr-2 h-4 w-4" /> Voice & Workflow </Button>
            </div>
            <ContentCarousel
              key={`case-studies-chatbot-${activeCaseStudyFilter}`}
              title=""
              items={getNotesForCategory('case-studies-chatbot', activeCaseStudyFilter)}
              itemType="note"
              selectedSkills={['Chatbot Creation']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Community Creations</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCommunityFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCommunityFilter('open-source')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'open-source' && "pill-gradient text-black border-transparent font-semibold")}> <Code className="mr-2 h-4 w-4" /> Open-Source Systems </Button>
                <Button onClick={() => setActiveCommunityFilter('education')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'education' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Education Projects </Button>
                <Button onClick={() => setActiveCommunityFilter('templates')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'templates' && "pill-gradient text-black border-transparent font-semibold")}> <FileText className="mr-2 h-4 w-4" /> Platform Templates </Button>
                <Button onClick={() => setActiveCommunityFilter('marketing-messaging')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'marketing-messaging' && "pill-gradient text-black border-transparent font-semibold")}> <Megaphone className="mr-2 h-4 w-4" /> Marketing & Messaging </Button>
                <Button onClick={() => setActiveCommunityFilter('self-hosting')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'self-hosting' && "pill-gradient text-black border-transparent font-semibold")}> <Server className="mr-2 h-4 w-4" /> Self-Hosting </Button>
            </div>
            <ContentCarousel
              key={`community-creations-chatbot-${activeCommunityFilter}`}
              title=""
              items={getNotesForCategory('community-creations-chatbot', activeCommunityFilter)}
              itemType="note"
              selectedSkills={['Chatbot Creation']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Skill Challenges</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveSkillChallengeFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('no-code')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'no-code' && "pill-gradient text-black border-transparent font-semibold")}> <Puzzle className="mr-2 h-4 w-4" /> No-Code/Low-Code </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('deployment-integrations')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'deployment-integrations' && "pill-gradient text-black border-transparent font-semibold")}> <Link className="mr-2 h-4 w-4" /> Deployment & Integrations </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('agent-engineering')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'agent-engineering' && "pill-gradient text-black border-transparent font-semibold")}> <BrainCircuit className="mr-2 h-4 w-4" /> Agent Engineering </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('voice-multimodal')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'voice-multimodal' && "pill-gradient text-black border-transparent font-semibold")}> <Mic className="mr-2 h-4 w-4" /> Voice & Multimodal </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('infra-cost')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'infra-cost' && "pill-gradient text-black border-transparent font-semibold")}> <DollarSign className="mr-2 h-4 w-4" /> Infrastructure & Cost </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('analytics-monitoring')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'analytics-monitoring' && "pill-gradient text-black border-transparent font-semibold")}> <BarChart3 className="mr-2 h-4 w-4" /> Analytics & Monitoring </Button>
            </div>
            <ContentCarousel
              key={`skill-challenges-chatbot-${activeSkillChallengeFilter}`}
              title=""
              items={getNotesForCategory('skill-challenges-chatbot', activeSkillChallengeFilter)}
              itemType="note"
              selectedSkills={['Chatbot Creation']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Trends & Updates</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveTrendsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveTrendsFilter('industry-investment')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'industry-investment' && "pill-gradient text-black border-transparent font-semibold")}> <DollarSign className="mr-2 h-4 w-4" /> Industry & Investment </Button>
                <Button onClick={() => setActiveTrendsFilter('model-platform')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'model-platform' && "pill-gradient text-black border-transparent font-semibold")}> <Layers className="mr-2 h-4 w-4" /> Model & Platform </Button>
                <Button onClick={() => setActiveTrendsFilter('workforce-disruption')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'workforce-disruption' && "pill-gradient text-black border-transparent font-semibold")}> <Users className="mr-2 h-4 w-4" /> Workforce Disruption </Button>
                <Button onClick={() => setActiveTrendsFilter('agentic-systems')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'agentic-systems' && "pill-gradient text-black border-transparent font-semibold")}> <Bot className="mr-2 h-4 w-4" /> Agentic Systems </Button>
                <Button onClick={() => setActiveTrendsFilter('media-voice-eval')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'media-voice-eval' && "pill-gradient text-black border-transparent font-semibold")}> <Edit className="mr-2 h-4 w-4" /> Media, Voice & Evaluation </Button>
            </div>
            <ContentCarousel
              key={`trends-updates-chatbot-${activeTrendsFilter}`}
              title=""
              items={getNotesForCategory('trends-updates-chatbot', activeTrendsFilter)}
              itemType="note"
              selectedSkills={['Chatbot Creation']}
            />
        </section>
      </div>
    </div>
  );
}
