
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
    BookOpen, LayoutGrid, Cpu, BrainCircuit, Users, BarChart3, TrendingUp, FlaskConical, Lightbulb, Zap, Clock, SearchCheck, Puzzle, Trophy, ArrowLeft, Server, Wrench, Shield, Workflow, FolderKanban, UsersRound, Hand, BarChart, BotMessageSquare, Mailbox, Shapes, MessageSquareHeart, Award, Timer, Target, User, Briefcase, Database, Rocket, DraftingCompass, Layers, Search, Heart, Code, Folder, Users2, LineChart, FileText, Router, Filter, List, Asterisk, Languages, Settings, Bot, HardDrive, Video, Mic, PenTool, GitBranch, Laptop, Megaphone, Palette, File, Star, Milestone
} from 'lucide-react';
import { useRouter } from 'next/navigation';

type BeginnerFilter = 'intro' | 'funnel' | 'conversion' | 'copywriting' | 'classic';
type MiniProjectFilter = 'landing-page' | 'ai-copywriting' | 'email-sequence' | 'classic-ads';
type ToolsFilter = 'landing-page' | 'ai-copywriting' | 'platforms' | 'creativity' | 'infrastructure' | 'research';
type CaseStudyFilter = 'disruptor-academy' | '322-method' | 'classic-styles' | 'proven-frameworks' | 'real-results';
type CommunityFilter = 'headline-selection' | 'ad-legends' | 'copywriting-styles' | 'funnel-sharing';
type SkillChallengeFilter = '322-funnel' | 'ogilvy-style' | 'schwartz-style' | 'diagnose-ads' | 'nurture-set' | 'budget-funnel';
type TrendsFilter = 'specialized-gpts' | 'simple-landing-pages' | 'founder-copywriting' | 'classic-philosophies' | 'ai-creative-director' | 'cohesive-funnels';


export default function MarketingAdsPage() {
  const router = useRouter();
  // @ts-ignore
  const heroImage = placeholderImages.skills['marketing-ads'];
  
  const [activeBeginnerFilter, setActiveBeginnerFilter] = useState<BeginnerFilter>('intro');
  const [activeMiniProjectFilter, setActiveMiniProjectFilter] = useState<MiniProjectFilter>('landing-page');
  const [activeToolsFilter, setActiveToolsFilter] = useState<ToolsFilter>('landing-page');
  const [activeCaseStudyFilter, setActiveCaseStudyFilter] = useState<CaseStudyFilter>('disruptor-academy');
  const [activeCommunityFilter, setActiveCommunityFilter] = useState<CommunityFilter>('headline-selection');
  const [activeSkillChallengeFilter, setActiveSkillChallengeFilter] = useState<SkillChallengeFilter>('322-funnel');
  const [activeTrendsFilter, setActiveTrendsFilter] = useState<TrendsFilter>('specialized-gpts');

  const getNotesForCategory = (category: string, filter: string) => {
    const allNotes = notes.filter(note => note.category === category && note.subCategory === filter);
    return allNotes;
  }

  const getFilteredToolsCourses = () => {
    const allToolsCourses = courses.filter(course => course.category === 'tools-needed-marketing');
    if (activeToolsFilter === 'landing-page' && activeToolsFilter === 'ai-copywriting' && activeToolsFilter === 'platforms' && activeToolsFilter === 'creativity' && activeToolsFilter === 'infrastructure' && activeToolsFilter === 'research') {
      return allToolsCourses;
    }
    return allToolsCourses.filter(course => course.toolCategory === activeToolsFilter);
  }
  
  return (
    <div className="marketing-ads-page space-y-12">
       <style jsx global>{`
        .marketing-ads-page .icon-gradient {
          background-image: linear-gradient(to bottom, #FFFFFF 45%, #ef4444 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
        }
        .marketing-ads-page .pill-gradient {
          background-image: radial-gradient(circle, #FFFFFF 8%, #ef4444 100%);
        }
        .marketing-ads-page .border-accent {
            border-color: #ef4444;
        }
        .marketing-ads-page .bg-primary {
            background-color: #ef4444;
        }
        .marketing-ads-page .bg-primary:hover {
            background-color: #ef4444;
            opacity: 0.9;
        }
        .marketing-ads-page .from-purple-600 {
           --tw-gradient-from: #ef4444;
           --tw-gradient-to: rgb(239 68 68 / 0);
        }
         .marketing-ads-page .to-purple-500 {
           --tw-gradient-to: #ef4444;
        }
      `}</style>
      
       <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Button variant="ghost" size="icon" className="absolute top-6 left-4 z-10" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6 text-white" />
          <span className="sr-only">Back</span>
        </Button>
        <Image
          src={heroImage.url}
          alt="AI for Marketing & Ads"
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
           <div className="flex flex-col" style={{lineHeight: '1'}}>
              <h1 className="font-wordmark text-5xl md:text-6xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #ef4444 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>AI for Marketing</h1>
              <h1 className="font-wordmark text-5xl md:text-6xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #ef4444 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>& Ads</h1>
           </div>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Beginner Tutorials</h2>
           <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveBeginnerFilter('intro')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'intro' && "pill-gradient text-black border-transparent font-semibold")}> <Lightbulb className="mr-2 h-4 w-4" /> Intro to AI Ads </Button>
              <Button onClick={() => setActiveBeginnerFilter('funnel')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'funnel' && "pill-gradient text-black border-transparent font-semibold")}> <Filter className="mr-2 h-4 w-4" /> Funnel Flow </Button>
              <Button onClick={() => setActiveBeginnerFilter('conversion')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'conversion' && "pill-gradient text-black border-transparent font-semibold")}> <TrendingUp className="mr-2 h-4 w-4" /> Ad Conversion </Button>
              <Button onClick={() => setActiveBeginnerFilter('copywriting')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'copywriting' && "pill-gradient text-black border-transparent font-semibold")}> <PenTool className="mr-2 h-4 w-4" /> AI Copywriting </Button>
              <Button onClick={() => setActiveBeginnerFilter('classic')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'classic' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Classic Advertising </Button>
            </div>
            <ContentCarousel
              key={`beginner-tutorials-marketing-${activeBeginnerFilter}`}
              title=""
              items={getNotesForCategory('beginner-tutorials-marketing', activeBeginnerFilter)}
              itemType="note"
              selectedSkills={['AI for Marketing & Ads']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Mini Projects</h2>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveMiniProjectFilter('landing-page')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'landing-page' && "pill-gradient text-black border-transparent font-semibold")}> <File className="mr-2 h-4 w-4" /> Landing Page </Button>
              <Button onClick={() => setActiveMiniProjectFilter('ai-copywriting')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'ai-copywriting' && "pill-gradient text-black border-transparent font-semibold")}> <PenTool className="mr-2 h-4 w-4" /> AI Copywriting </Button>
              <Button onClick={() => setActiveMiniProjectFilter('email-sequence')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'email-sequence' && "pill-gradient text-black border-transparent font-semibold")}> <Mailbox className="mr-2 h-4 w-4" /> Email Sequence </Button>
              <Button onClick={() => setActiveMiniProjectFilter('classic-ads')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'classic-ads' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Classic Ads </Button>
          </div>
          <ContentCarousel
            key={`mini-projects-marketing-${activeMiniProjectFilter}`}
            title=""
            items={getNotesForCategory('mini-projects-marketing', activeMiniProjectFilter)}
            itemType="note"
            selectedSkills={['AI for Marketing & Ads']}
          />
        </section>

         <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Tools Needed</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveToolsFilter('landing-page')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'landing-page' && "pill-gradient text-black border-transparent font-semibold")}> <File className="mr-2 h-4 w-4" /> Landing Page </Button>
                <Button onClick={() => setActiveToolsFilter('ai-copywriting')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'ai-copywriting' && "pill-gradient text-black border-transparent font-semibold")}> <PenTool className="mr-2 h-4 w-4" /> AI Copywriting </Button>
                <Button onClick={() => setActiveToolsFilter('platforms')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'platforms' && "pill-gradient text-black border-transparent font-semibold")}> <Megaphone className="mr-2 h-4 w-4" /> Ad Platforms </Button>
                <Button onClick={() => setActiveToolsFilter('creativity')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'creativity' && "pill-gradient text-black border-transparent font-semibold")}> <Palette className="mr-2 h-4 w-4" /> Creativity/Assets </Button>
                <Button onClick={() => setActiveToolsFilter('infrastructure')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'infrastructure' && "pill-gradient text-black border-transparent font-semibold")}> <Server className="mr-2 h-4 w-4" /> Funnel Infrastructure </Button>
                <Button onClick={() => setActiveToolsFilter('research')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'research' && "pill-gradient text-black border-transparent font-semibold")}> <Search className="mr-2 h-4 w-4" /> Research </Button>
            </div>
            <CircleCardCarousel
              key="tools-needed-marketing-carousel"
              title=""
              courses={getFilteredToolsCourses()}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Case Studies</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCaseStudyFilter('disruptor-academy')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'disruptor-academy' && "pill-gradient text-black border-transparent font-semibold")}> <Milestone className="mr-2 h-4 w-4" /> Disruptor Academy Funnel </Button>
                <Button onClick={() => setActiveCaseStudyFilter('322-method')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === '322-method' && "pill-gradient text-black border-transparent font-semibold")}> <List className="mr-2 h-4 w-4" /> 322 Method </Button>
                <Button onClick={() => setActiveCaseStudyFilter('classic-styles')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'classic-styles' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Classic Ad Styles </Button>
                <Button onClick={() => setActiveCaseStudyFilter('proven-frameworks')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'proven-frameworks' && "pill-gradient text-black border-transparent font-semibold")}> <Wrench className="mr-2 h-4 w-4" /> Proven Frameworks </Button>
                <Button onClick={() => setActiveCaseStudyFilter('real-results')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'real-results' && "pill-gradient text-black border-transparent font-semibold")}> <BarChart className="mr-2 h-4 w-4" /> Real Results </Button>
            </div>
            <ContentCarousel
              key={`case-studies-marketing-${activeCaseStudyFilter}`}
              title=""
              items={getNotesForCategory('case-studies-marketing', activeCaseStudyFilter)}
              itemType="note"
              selectedSkills={['AI for Marketing & Ads']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Community Creations</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCommunityFilter('headline-selection')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'headline-selection' && "pill-gradient text-black border-transparent font-semibold")}> <Star className="mr-2 h-4 w-4" /> Headline Selection </Button>
                <Button onClick={() => setActiveCommunityFilter('ad-legends')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'ad-legends' && "pill-gradient text-black border-transparent font-semibold")}> <Users className="mr-2 h-4 w-4" /> Ad Legends </Button>
                <Button onClick={() => setActiveCommunityFilter('copywriting-styles')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'copywriting-styles' && "pill-gradient text-black border-transparent font-semibold")}> <PenTool className="mr-2 h-4 w-4" /> Copywriting Styles </Button>
                <Button onClick={() => setActiveCommunityFilter('funnel-sharing')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'funnel-sharing' && "pill-gradient text-black border-transparent font-semibold")}> <Filter className="mr-2 h-4 w-4" /> Funnel Sharing </Button>
            </div>
            <ContentCarousel
              key={`community-creations-marketing-${activeCommunityFilter}`}
              title=""
              items={getNotesForCategory('community-creations-marketing', activeCommunityFilter)}
              itemType="note"
              selectedSkills={['AI for Marketing & Ads']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Skill Challenges</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveSkillChallengeFilter('322-funnel')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === '322-funnel' && "pill-gradient text-black border-transparent font-semibold")}> <List className="mr-2 h-4 w-4" /> 322 Funnel </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('ogilvy-style')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'ogilvy-style' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Ogilvy Style </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('schwartz-style')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'schwartz-style' && "pill-gradient text-black border-transparent font-semibold")}> <BrainCircuit className="mr-2 h-4 w-4" /> Schwartz Style </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('diagnose-ads')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'diagnose-ads' && "pill-gradient text-black border-transparent font-semibold")}> <SearchCheck className="mr-2 h-4 w-4" /> Diagnose Ads </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('nurture-set')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'nurture-set' && "pill-gradient text-black border-transparent font-semibold")}> <Mailbox className="mr-2 h-4 w-4" /> Nurture Set </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('budget-funnel')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'budget-funnel' && "pill-gradient text-black border-transparent font-semibold")}> <BarChart className="mr-2 h-4 w-4" /> Budget Funnel </Button>
            </div>
            <ContentCarousel
              key={`skill-challenges-marketing-${activeSkillChallengeFilter}`}
              title=""
              items={getNotesForCategory('skill-challenges-marketing', activeSkillChallengeFilter)}
              itemType="note"
              selectedSkills={['AI for Marketing & Ads']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Trends & Updates</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveTrendsFilter('specialized-gpts')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'specialized-gpts' && "pill-gradient text-black border-transparent font-semibold")}> <Bot className="mr-2 h-4 w-4" /> Specialized GPTs </Button>
                <Button onClick={() => setActiveTrendsFilter('simple-landing-pages')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'simple-landing-pages' && "pill-gradient text-black border-transparent font-semibold")}> <File className="mr-2 h-4 w-4" /> Simple LPs </Button>
                <Button onClick={() => setActiveTrendsFilter('founder-copywriting')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'founder-copywriting' && "pill-gradient text-black border-transparent font-semibold")}> <User className="mr-2 h-4 w-4" /> Founder-Style Copy </Button>
                <Button onClick={() => setActiveTrendsFilter('classic-philosophies')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'classic-philosophies' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Classic Philosophies </Button>
                <Button onClick={() => setActiveTrendsFilter('ai-creative-director')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'ai-creative-director' && "pill-gradient text-black border-transparent font-semibold")}> <Palette className="mr-2 h-4 w-4" /> AI Creative Director </Button>
                <Button onClick={() => setActiveTrendsFilter('cohesive-funnels')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'cohesive-funnels' && "pill-gradient text-black border-transparent font-semibold")}> <Filter className="mr-2 h-4 w-4" /> Cohesive Funnels </Button>
            </div>
            <ContentCarousel
              key={`trends-updates-marketing-${activeTrendsFilter}`}
              title=""
              items={getNotesForCategory('trends-updates-marketing', activeTrendsFilter)}
              itemType="note"
              selectedSkills={['AI for Marketing & Ads']}
            />
        </section>
      </div>
    </div>
  );
}
