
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

type BeginnerFilter = 'all' | 'agent' | 'brand-voice' | 'data-training' | 'hooks' | 'value-equation';
type MiniProjectFilter = 'all' | 'build-template' | 'transcribe-videos' | 'log-metrics' | 'generate-hooks' | 'create-script' | 'research-system';
type ToolsFilter = 'all' | 'ai-model' | 'brand-voice' | 'transcription' | 'analytics' | 'research' | 'production';
type CaseStudyFilter = 'all' | 'growth' | 'content-shift' | 'personalization' | 'training' | 'virality';
type CommunityFilter = 'all' | 'templates' | 'cta-testing' | 'public-teaching' | 'workflow-adoption';
type SkillChallengeFilter = 'all' | 'brand-voice' | 'transcription-analysis' | 'metric-optimization' | 'hook-generator' | 'script-build' | 'research-hour';
type TrendsFilter = 'all' | 'creative-agents' | 'service-content' | 'data-creativity' | 'emotional-hooks' | 'research-first' | 'strong-ctas';


export default function SocialMediaPage() {
  const router = useRouter();
  // @ts-ignore
  const heroImage = placeholderImages.skills['social-media'];
  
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
    const allToolsCourses = courses.filter(course => course.category === 'tools-needed-social');
    if (activeToolsFilter === 'all') {
      return allToolsCourses;
    }
    return allToolsCourses.filter(course => course.toolCategory === activeToolsFilter);
  }
  
  return (
    <div className="social-media-page space-y-12">
       <style jsx global>{`
        .social-media-page .icon-gradient {
          background-image: linear-gradient(to bottom, #FFFFFF 45%, #d946ef 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
        }
        .social-media-page .pill-gradient {
          background-image: radial-gradient(circle, #FFFFFF 8%, #d946ef 100%);
        }
        .social-media-page .border-accent {
            border-color: #d946ef;
        }
        .social-media-page .bg-primary {
            background-color: #d946ef;
        }
        .social-media-page .bg-primary:hover {
            background-color: #d946ef;
            opacity: 0.9;
        }
        .social-media-page .from-purple-600 {
           --tw-gradient-from: #d946ef;
           --tw-gradient-to: rgb(217 70 239 / 0);
        }
         .social-media-page .to-purple-500 {
           --tw-gradient-to: #d946ef;
        }
      `}</style>
      
       <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Button variant="ghost" size="icon" className="absolute top-6 left-4 z-10" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6 text-white" />
          <span className="sr-only">Back</span>
        </Button>
        <Image
          src={heroImage.url}
          alt="AI for Social Media Content"
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
           <div className="flex flex-col" style={{lineHeight: '1'}}>
              <h1 className="font-wordmark text-5xl md:text-6xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #d946ef 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>AI for Social</h1>
              <h1 className="font-wordmark text-5xl md:text-6xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #d946ef 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Media Content</h1>
           </div>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Beginner Tutorials</h2>
           <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveBeginnerFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveBeginnerFilter('agent')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'agent' && "pill-gradient text-black border-transparent font-semibold")}> <Bot className="mr-2 h-4 w-4" /> AI Agent </Button>
              <Button onClick={() => setActiveBeginnerFilter('brand-voice')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'brand-voice' && "pill-gradient text-black border-transparent font-semibold")}> <Mic className="mr-2 h-4 w-4" /> Brand Voice </Button>
              <Button onClick={() => setActiveBeginnerFilter('data-training')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'data-training' && "pill-gradient text-black border-transparent font-semibold")}> <Database className="mr-2 h-4 w-4" /> Data Training </Button>
              <Button onClick={() => setActiveBeginnerFilter('hooks')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'hooks' && "pill-gradient text-black border-transparent font-semibold")}> <Heart className="mr-2 h-4 w-4" /> Emotional Hooks </Button>
              <Button onClick={() => setActiveBeginnerFilter('value-equation')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'value-equation' && "pill-gradient text-black border-transparent font-semibold")}> <BarChart className="mr-2 h-4 w-4" /> Value Equation </Button>
            </div>
            <ContentCarousel
              key={`beginner-tutorials-social-${activeBeginnerFilter}`}
              title=""
              items={getNotesForCategory('beginner-tutorials-social', activeBeginnerFilter)}
              itemType="note"
              selectedSkills={['AI for Social Media Content']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Mini Projects</h2>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveMiniProjectFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveMiniProjectFilter('build-template')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'build-template' && "pill-gradient text-black border-transparent font-semibold")}> <Palette className="mr-2 h-4 w-4" /> Brand Voice Template </Button>
              <Button onClick={() => setActiveMiniProjectFilter('transcribe-videos')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'transcribe-videos' && "pill-gradient text-black border-transparent font-semibold")}> <Mic className="mr-2 h-4 w-4" /> Transcribe Videos </Button>
              <Button onClick={() => setActiveMiniProjectFilter('log-metrics')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'log-metrics' && "pill-gradient text-black border-transparent font-semibold")}> <BarChart3 className="mr-2 h-4 w-4" /> Log Metrics </Button>
              <Button onClick={() => setActiveMiniProjectFilter('generate-hooks')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'generate-hooks' && "pill-gradient text-black border-transparent font-semibold")}> <Sparkles className="mr-2 h-4 w-4" /> Generate Hooks </Button>
              <Button onClick={() => setActiveMiniProjectFilter('create-script')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'create-script' && "pill-gradient text-black border-transparent font-semibold")}> <PenTool className="mr-2 h-4 w-4" /> Create Script </Button>
              <Button onClick={() => setActiveMiniProjectFilter('research-system')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'research-system' && "pill-gradient text-black border-transparent font-semibold")}> <Search className="mr-2 h-4 w-4" /> Research System </Button>
          </div>
          <ContentCarousel
            key={`mini-projects-social-${activeMiniProjectFilter}`}
            title=""
            items={getNotesForCategory('mini-projects-social', activeMiniProjectFilter)}
            itemType="note"
            selectedSkills={['AI for Social Media Content']}
          />
        </section>

         <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Tools Needed</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveToolsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveToolsFilter('ai-model')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'ai-model' && "pill-gradient text-black border-transparent font-semibold")}> <Cpu className="mr-2 h-4 w-4" /> AI Model </Button>
                <Button onClick={() => setActiveToolsFilter('brand-voice')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'brand-voice' && "pill-gradient text-black border-transparent font-semibold")}> <Mic className="mr-2 h-4 w-4" /> Brand Voice Training </Button>
                <Button onClick={() => setActiveToolsFilter('transcription')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'transcription' && "pill-gradient text-black border-transparent font-semibold")}> <FileText className="mr-2 h-4 w-4" /> Video Transcription </Button>
                <Button onClick={() => setActiveToolsFilter('analytics')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'analytics' && "pill-gradient text-black border-transparent font-semibold")}> <BarChart3 className="mr-2 h-4 w-4" /> Analytics & Metrics </Button>
                <Button onClick={() => setActiveToolsFilter('research')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'research' && "pill-gradient text-black border-transparent font-semibold")}> <Search className="mr-2 h-4 w-4" /> Research Tools </Button>
                <Button onClick={() => setActiveToolsFilter('production')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'production' && "pill-gradient text-black border-transparent font-semibold")}> <Camera className="mr-2 h-4 w-4" /> Content Production </Button>
            </div>
            <CircleCardCarousel
              key="tools-needed-social-carousel"
              title=""
              courses={getFilteredToolsCourses()}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Case Studies</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCaseStudyFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCaseStudyFilter('growth')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'growth' && "pill-gradient text-black border-transparent font-semibold")}> <TrendingUp className="mr-2 h-4 w-4" /> Follower Growth </Button>
                <Button onClick={() => setActiveCaseStudyFilter('content-shift')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'content-shift' && "pill-gradient text-black border-transparent font-semibold")}> <FileText className="mr-2 h-4 w-4" /> Content Shift </Button>
                <Button onClick={() => setActiveCaseStudyFilter('personalization')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'personalization' && "pill-gradient text-black border-transparent font-semibold")}> <User className="mr-2 h-4 w-4" /> Personalization </Button>
                <Button onClick={() => setActiveCaseStudyFilter('training')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'training' && "pill-gradient text-black border-transparent font-semibold")}> <BrainCircuit className="mr-2 h-4 w-4" /> AI Training </Button>
                <Button onClick={() => setActiveCaseStudyFilter('virality')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'virality' && "pill-gradient text-black border-transparent font-semibold")}> <Zap className="mr-2 h-4 w-4" /> Virality </Button>
            </div>
            <ContentCarousel
              key={`case-studies-social-${activeCaseStudyFilter}`}
              title=""
              items={getNotesForCategory('case-studies-social', activeCaseStudyFilter)}
              itemType="note"
              selectedSkills={['AI for Social Media Content']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Community Creations</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCommunityFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCommunityFilter('templates')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'templates' && "pill-gradient text-black border-transparent font-semibold")}> <BookCopy className="mr-2 h-4 w-4" /> Templates & Prompts </Button>
                <Button onClick={() => setActiveCommunityFilter('cta-testing')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'cta-testing' && "pill-gradient text-black border-transparent font-semibold")}> <TestTube className="mr-2 h-4 w-4" /> CTA Testing </Button>
                <Button onClick={() => setActiveCommunityFilter('public-teaching')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'public-teaching' && "pill-gradient text-black border-transparent font-semibold")}> <Users className="mr-2 h-4 w-4" /> Public Teaching </Button>
                <Button onClick={() => setActiveCommunityFilter('workflow-adoption')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'workflow-adoption' && "pill-gradient text-black border-transparent font-semibold")}> <Workflow className="mr-2 h-4 w-4" /> Workflow Adoption </Button>
            </div>
            <ContentCarousel
              key={`community-creations-social-${activeCommunityFilter}`}
              title=""
              items={getNotesForCategory('community-creations-social', activeCommunityFilter)}
              itemType="note"
              selectedSkills={['AI for Social Media Content']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Skill Challenges</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveSkillChallengeFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('brand-voice')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'brand-voice' && "pill-gradient text-black border-transparent font-semibold")}> <Mic className="mr-2 h-4 w-4" /> Brand Voice </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('transcription-analysis')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'transcription-analysis' && "pill-gradient text-black border-transparent font-semibold")}> <FileText className="mr-2 h-4 w-4" /> Transcription Analysis </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('metric-optimization')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'metric-optimization' && "pill-gradient text-black border-transparent font-semibold")}> <BarChart3 className="mr-2 h-4 w-4" /> Metric Optimization </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('hook-generator')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'hook-generator' && "pill-gradient text-black border-transparent font-semibold")}> <Sparkles className="mr-2 h-4 w-4" /> Hook Generator </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('script-build')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'script-build' && "pill-gradient text-black border-transparent font-semibold")}> <PenTool className="mr-2 h-4 w-4" /> Script Build </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('research-hour')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'research-hour' && "pill-gradient text-black border-transparent font-semibold")}> <Search className="mr-2 h-4 w-4" /> Research Hour </Button>
            </div>
            <ContentCarousel
              key={`skill-challenges-social-${activeSkillChallengeFilter}`}
              title=""
              items={getNotesForCategory('skill-challenges-social', activeSkillChallengeFilter)}
              itemType="note"
              selectedSkills={['AI for Social Media Content']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Trends & Updates</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveTrendsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveTrendsFilter('creative-agents')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'creative-agents' && "pill-gradient text-black border-transparent font-semibold")}> <Bot className="mr-2 h-4 w-4" /> Creative Agents </Button>
                <Button onClick={() => setActiveTrendsFilter('service-content')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'service-content' && "pill-gradient text-black border-transparent font-semibold")}> <Users className="mr-2 h-4 w-4" /> Service Content </Button>
                <Button onClick={() => setActiveTrendsFilter('data-creativity')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'data-creativity' && "pill-gradient text-black border-transparent font-semibold")}> <BrainCircuit className="mr-2 h-4 w-4" /> Data-Driven Creativity </Button>
                <Button onClick={() => setActiveTrendsFilter('emotional-hooks')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'emotional-hooks' && "pill-gradient text-black border-transparent font-semibold")}> <Heart className="mr-2 h-4 w-4" /> Emotional Hooks </Button>
                <Button onClick={() => setActiveTrendsFilter('research-first')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'research-first' && "pill-gradient text-black border-transparent font-semibold")}> <Search className="mr-2 h-4 w-4" /> Research-First Culture </Button>
                <Button onClick={() => setActiveTrendsFilter('strong-ctas')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'strong-ctas' && "pill-gradient text-black border-transparent font-semibold")}> <Megaphone className="mr-2 h-4 w-4" /> Strong CTAs </Button>
            </div>
            <ContentCarousel
              key={`trends-updates-social-${activeTrendsFilter}`}
              title=""
              items={getNotesForCategory('trends-updates-social', activeTrendsFilter)}
              itemType="note"
              selectedSkills={['AI for Social Media Content']}
            />
        </section>
      </div>
    </div>
  );
}
