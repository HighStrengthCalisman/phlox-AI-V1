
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
    BookOpen, LayoutGrid, Cpu, BrainCircuit, Users, BarChart3, TrendingUp, FlaskConical, Lightbulb, Zap, Clock, SearchCheck, Puzzle, Trophy, ArrowLeft, Server, Wrench, Shield, Workflow, FolderKanban, UsersRound, Hand, BarChart, BotMessageSquare, Mailbox, Shapes, MessageSquareHeart, Award, Timer, Target, User, Briefcase, Database, Rocket, DraftingCompass, Layers, Search, Heart, Code, Folder, Users2, LineChart, FileText, Router, Filter, List, Asterisk, Languages, Settings, Bot, HardDrive, Video, Mic, PenTool, GitBranch, Laptop, Megaphone, Palette, File, Star, Milestone, ThumbsUp, Sparkles, BookCopy, TestTube, Share2, MessageSquare, Camera, Link, DollarSign, Building, Package, Edit, BarChart2, Image as ImageIcon
} from 'lucide-react';
import { useRouter } from 'next/navigation';

type BeginnerFilter = 'all' | 'core-concepts' | 'firefly-foundations' | 'photoshop-basics' | 'video-editing-fundamentals' | 'agents-automation';
type MiniProjectFilter = 'all' | 'firefly-graphics' | 'photoshop-editing' | 'ai-video-editing';
type ToolsFilter = 'all' | 'generative-design' | 'ai-video-editing' | 'supporting-infrastructure';
type CaseStudyFilter = 'all' | 'graphic-design' | 'photoshop-ai' | 'ai-video-editing' | 'automation-agency';
type CommunityFilter = 'all' | 'ai-graphics' | 'ai-video';
type SkillChallengeFilter = 'all' | 'graphics' | 'image-editing' | 'video-editing' | 'automation';
type TrendsFilter = 'all';


export default function VideoEditingPage() {
  const router = useRouter();
  const heroImage = placeholderImages.skills['video-editing'];
  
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
    const allToolsCourses = courses.filter(course => course.category === 'tools-needed-ve');
    if (activeToolsFilter === 'all') {
      return allToolsCourses;
    }
    return allToolsCourses.filter(course => course.toolCategory === activeToolsFilter);
  }

  return (
    <div className="video-editing-page space-y-12">
       <style jsx global>{`
        .video-editing-page .icon-gradient {
          background-image: linear-gradient(to bottom, #FFFFFF 45%, #14b8a6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
        }
        .video-editing-page .pill-gradient {
          background-image: radial-gradient(circle, #FFFFFF 8%, #14b8a6 100%);
        }
        .video-editing-page .border-accent {
            border-color: #14b8a6;
        }
        .video-editing-page .bg-primary {
            background-color: #14b8a6;
        }
        .video-editing-page .bg-primary:hover {
            background-color: #14b8a6;
            opacity: 0.9;
        }
        .video-editing-page .from-purple-600 {
           --tw-gradient-from: #14b8a6;
           --tw-gradient-to: rgb(20 184 166 / 0);
        }
         .video-editing-page .to-purple-500 {
           --tw-gradient-to: #14b8a6;
        }
      `}</style>
      
       <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Button variant="ghost" size="icon" className="absolute top-6 left-4 z-10" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6 text-white" />
          <span className="sr-only">Back</span>
        </Button>
        <Image
          src={heroImage.url}
          alt="AI for Video Editing &amp; Motion Graphics"
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
           <div className="flex flex-col" style={{lineHeight: '1'}}>
                <h1 className="font-wordmark text-5xl md:text-6xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #14b8a6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>AI for Video Editing</h1>
                <h1 className="font-wordmark text-5xl md:text-6xl" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #14b8a6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>&amp; Motion Graphics</h1>
           </div>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Beginner Tutorials</h2>
           <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveBeginnerFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveBeginnerFilter('core-concepts')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'core-concepts' && "pill-gradient text-black border-transparent font-semibold")}> <BookOpen className="mr-2 h-4 w-4" /> Core Concepts </Button>
              <Button onClick={() => setActiveBeginnerFilter('firefly-foundations')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'firefly-foundations' && "pill-gradient text-black border-transparent font-semibold")}> <Sparkles className="mr-2 h-4 w-4" /> Adobe Firefly </Button>
              <Button onClick={() => setActiveBeginnerFilter('photoshop-basics')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'photoshop-basics' && "pill-gradient text-black border-transparent font-semibold")}> <ImageIcon className="mr-2 h-4 w-4" /> Photoshop AI </Button>
              <Button onClick={() => setActiveBeginnerFilter('video-editing-fundamentals')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'video-editing-fundamentals' && "pill-gradient text-black border-transparent font-semibold")}> <Video className="mr-2 h-4 w-4" /> AI Video Editing </Button>
              <Button onClick={() => setActiveBeginnerFilter('agents-automation')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeBeginnerFilter === 'agents-automation' && "pill-gradient text-black border-transparent font-semibold")}> <Bot className="mr-2 h-4 w-4" /> Agents & Automation </Button>
            </div>
            <ContentCarousel
              key={`beginner-tutorials-ve-${activeBeginnerFilter}`}
              title=""
              items={getNotesForCategory('beginner-tutorials-ve', activeBeginnerFilter)}
              itemType="note"
              selectedSkills={['AI for Video Editing & Motion Graphics']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Mini Projects</h2>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveMiniProjectFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveMiniProjectFilter('firefly-graphics')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'firefly-graphics' && "pill-gradient text-black border-transparent font-semibold")}> <ImageIcon className="mr-2 h-4 w-4" /> Graphics (Firefly) </Button>
              <Button onClick={() => setActiveMiniProjectFilter('photoshop-editing')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'photoshop-editing' && "pill-gradient text-black border-transparent font-semibold")}> <Palette className="mr-2 h-4 w-4" /> Photoshop Editing </Button>
              <Button onClick={() => setActiveMiniProjectFilter('ai-video-editing')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeMiniProjectFilter === 'ai-video-editing' && "pill-gradient text-black border-transparent font-semibold")}> <Video className="mr-2 h-4 w-4" /> AI Video Editing </Button>
          </div>
          <ContentCarousel
            key={`mini-projects-ve-${activeMiniProjectFilter}`}
            title=""
            items={getNotesForCategory('mini-projects-ve', activeMiniProjectFilter)}
            itemType="note"
            selectedSkills={['AI for Video Editing & Motion Graphics']}
          />
        </section>

         <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Tools Needed</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveToolsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveToolsFilter('generative-design')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'generative-design' && "pill-gradient text-black border-transparent font-semibold")}> <Palette className="mr-2 h-4 w-4" /> Generative Design </Button>
                <Button onClick={() => setActiveToolsFilter('ai-video-editing')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'ai-video-editing' && "pill-gradient text-black border-transparent font-semibold")}> <Video className="mr-2 h-4 w-4" /> AI Video Editing </Button>
                <Button onClick={() => setActiveToolsFilter('supporting-infrastructure')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeToolsFilter === 'supporting-infrastructure' && "pill-gradient text-black border-transparent font-semibold")}> <Server className="mr-2 h-4 w-4" /> Infrastructure </Button>
            </div>
            <CircleCardCarousel
              key="tools-needed-ve-carousel"
              title=""
              courses={getFilteredToolsCourses()}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Case Studies</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCaseStudyFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCaseStudyFilter('graphic-design')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'graphic-design' && "pill-gradient text-black border-transparent font-semibold")}> <ImageIcon className="mr-2 h-4 w-4" /> Graphic Design </Button>
                <Button onClick={() => setActiveCaseStudyFilter('photoshop-ai')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'photoshop-ai' && "pill-gradient text-black border-transparent font-semibold")}> <Palette className="mr-2 h-4 w-4" /> Photoshop AI </Button>
                <Button onClick={() => setActiveCaseStudyFilter('ai-video-editing')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'ai-video-editing' && "pill-gradient text-black border-transparent font-semibold")}> <Video className="mr-2 h-4 w-4" /> AI Video Editing </Button>
                <Button onClick={() => setActiveCaseStudyFilter('automation-agency')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCaseStudyFilter === 'automation-agency' && "pill-gradient text-black border-transparent font-semibold")}> <Bot className="mr-2 h-4 w-4" /> Automation & Agency </Button>
            </div>
            <ContentCarousel
              key={`case-studies-ve-${activeCaseStudyFilter}`}
              title=""
              items={getNotesForCategory('case-studies-ve', activeCaseStudyFilter)}
              itemType="note"
              selectedSkills={['AI for Video Editing & Motion Graphics']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Community Creations</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCommunityFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCommunityFilter('ai-graphics')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'ai-graphics' && "pill-gradient text-black border-transparent font-semibold")}> <ImageIcon className="mr-2 h-4 w-4" /> AI Graphics </Button>
                <Button onClick={() => setActiveCommunityFilter('ai-video')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeCommunityFilter === 'ai-video' && "pill-gradient text-black border-transparent font-semibold")}> <Video className="mr-2 h-4 w-4" /> AI Video </Button>
            </div>
            <ContentCarousel
              key={`community-creations-ve-${activeCommunityFilter}`}
              title=""
              items={getNotesForCategory('community-creations-ve', activeCommunityFilter)}
              itemType="note"
              selectedSkills={['AI for Video Editing & Motion Graphics']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Skill Challenges</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveSkillChallengeFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('graphics')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'graphics' && "pill-gradient text-black border-transparent font-semibold")}> <ImageIcon className="mr-2 h-4 w-4" /> Graphics </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('image-editing')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'image-editing' && "pill-gradient text-black border-transparent font-semibold")}> <Palette className="mr-2 h-4 w-4" /> Image Editing </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('video-editing')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'video-editing' && "pill-gradient text-black border-transparent font-semibold")}> <Video className="mr-2 h-4 w-4" /> Video Editing </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('automation')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeSkillChallengeFilter === 'automation' && "pill-gradient text-black border-transparent font-semibold")}> <Bot className="mr-2 h-4 w-4" /> Automation </Button>
            </div>
            <ContentCarousel
              key={`skill-challenges-ve-${activeSkillChallengeFilter}`}
              title=""
              items={getNotesForCategory('skill-challenges-ve', activeSkillChallengeFilter)}
              itemType="note"
              selectedSkills={['AI for Video Editing & Motion Graphics']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Trends & Updates</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveTrendsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0 border-accent text-white", activeTrendsFilter === 'all' && "pill-gradient text-black border-transparent font-semibold")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
            </div>
            <ContentCarousel
              key={`trends-updates-ve-${activeTrendsFilter}`}
              title=""
              items={getNotesForCategory('trends-updates-ve', activeTrendsFilter)}
              itemType="note"
              selectedSkills={['AI for Video Editing & Motion Graphics']}
            />
        </section>
      </div>
    </div>
  );
}

    