
'use client';

import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { ContentCarousel } from '@/components/home/ContentCarousel';
import { courses, notes } from '@/lib/data';
import { CircleCardCarousel } from '@/components/shared/CircleCardCarousel';
import type { Course, Note } from '@/lib/types';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { BookOpen, LayoutGrid, Palette, Rocket, DraftingCompass, Layers, Search, Heart, Cpu, BrainCircuit, Users, BarChart3, TrendingUp, FlaskConical, Lightbulb, Zap, Clock, Scissors, SearchCheck, Puzzle, Trophy, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

type BeginnerFilter = 'all' | 'foundation' | 'ux' | 'ui';
type MiniProjectFilter = 'all' | 'beginner' | 'intermediate' | 'advanced';
type ToolsFilter = 'all' | 'design' | 'research' | 'testing' | 'ai';
type CaseStudyFilter = 'all' | 'product' | 'feature' | 'process';
type CommunityFilter = 'all' | 'challenges' | 'collaboration' | 'creative' | 'analytical';
type SkillChallengeFilter = 'all' | 'time' | 'creative' | 'analytical' | 'component';
type TrendsFilter = 'all' | 'visual' | 'system' | 'interaction' | 'tech';

const beginnerTutorialsSubCategories: { [key: string]: string[] } = {
  foundation: [
    'Understanding UI vs UX',
    'What is a design problem?',
    'Psychology of users (BJ Fogg & Dual Process Theory)',
    'How to observe real-world UX patterns',
  ],
  ux: [
    'Design Thinking Framework',
    'User journeys & flows',
    'Information architecture basics',
    'Accessibility basics (WCAG intro)',
    'UX writing fundamentals',
  ],
  ui: [
    'Wireframing fundamentals',
    'Atomic design explained simply',
    'Visual hierarchy principles',
    'Introduction to typography',
    'Colour theory basics for UI',
    'Layout & grid systems',
  ],
};

const miniProjectsSubCategories: { [key: string]: string[] } = {
  beginner: [
    'Daily UI redesigns (login screens, dashboards, cards)',
    'To-do list app UI',
    'Weather app interface',
    'Restaurant menu mobile UI',
    'Subscription paywall screen layout',
  ],
  intermediate: [
    'Redesign your college app',
    'Food delivery mini-app UI',
    'Chat app redesign',
    'Build a music app playlist screen',
    'Personal finance tracker UI',
    'Chrome extension UI exploration',
  ],
  advanced: [
    'E-commerce product page redesign',
    'Create a digital wallet UI',
    'Mock travel booking app',
    'Onboarding flow (3–5 screens)',
  ],
};

const toolsSubCategories: { [key: string]: string[] } = {
  design: [ 'Figma', 'Adobe XD', 'Sketch', 'FigJam', 'Whimsical', 'Balsamiq (wireframing)' ],
  research: [ 'Dribbble', 'Behance', 'Mobbin', 'Uplabs', 'Awwwards', 'Sharpen.design (UX prompts)' ],
  testing: [ 'Maze', 'Useberry', 'Optimal Workshop', 'AB testing platforms', 'Hotjar (heatmaps)' ],
  ai: [ 'ChatGPT for UX writing', 'Galileo AI for UI mocks', 'Midjourney for visual direction' ]
};

const caseStudiesSubCategories: { [key: string]: string[] } = {
  product: [ 'Budgeting App Redesign', 'Mobile Banking App Redesign', 'Habit Tracking App', 'Travel Booking Friction Analysis', 'OTT App Navigation' ],
  feature: [ 'Food Delivery UX Flow Study', 'E-Commerce Checkout Improvement', 'Social Media “New Feature UX”', 'Instagram Reels Page', 'Amazon Product Filters', 'Reducing Drop-Off in Onboarding' ],
  process: [ 'Accessibility-Focused Case Study', 'Dark vs Light Mode Usability', 'High-Fidelity Prototype Walkthrough' ]
};

const communitySubCategories: { [key: string]: string[] } = {
  challenges: [ 'Weekly UI replica challenge', 'Monthly collab mini-project', 'Community-voted best design of the month', 'Dark mode contest', 'Redesign challenge with constraints' ],
  collaboration: [ 'Task: redesign each other\'s UI', '“Fix this UI” community submissions', 'Public portfolio review' ],
  creative: [ 'Icon creation challenge', 'Micro-interaction creation', 'Figma community component library' ],
  analytical: [ 'UX teardown of trending apps' ]
};

const skillChallengeSubCategories: { [key: string]: string[] } = {
  time: [ '7-day UI challenge', '30-minute low-fidelity wireframe challenge', 'Make a landing page hero section in 20 min', 'Make a UX case study in 2 hours' ],
  creative: [ 'Redesign an app using only 2 colours', 'No-text UI challenge (icons only)', 'Redesign Instagram story viewer', 'Redesign a cringe-looking website' ],
  analytical: [ 'UX observation of 5 apps', 'WCAG compliance audit challenge', 'Accessibility conversion challenge' ],
  component: [ '1-component-per-day design sprint', 'Build a micro-interaction with a tool', 'Create a minimal design system', 'Rearrange bad layout into a clean one' ]
};

const trendsSubCategories: { [key: string]: string[] } = {
  visual: [ 'Minimalism', 'Brutalism UI', 'Glassmorphism', 'Neumorphism 2.0', '3D UI and futuristic UIs' ],
  system: [ 'Dynamic colour systems (Material 3)', 'Design tokens in design systems', 'Real-time collaborative prototyping' ],
  interaction: [ 'Motion UI & micro-interactions', 'Gesture-based navigation', 'Voice UI & multimodal UX', 'Chat-based interfaces' ],
  tech: [ 'AI-assisted design workflows', 'Personalised UX based on behaviour', 'Accessibility-first design' ]
};


export default function UiUxPage() {
  const router = useRouter();
  const heroImage = placeholderImages.skills.uiux;
  const [activeBeginnerFilter, setActiveBeginnerFilter] = useState<BeginnerFilter>('all');
  const [activeMiniProjectFilter, setActiveMiniProjectFilter] = useState<MiniProjectFilter>('all');
  const [activeToolsFilter, setActiveToolsFilter] = useState<ToolsFilter>('all');
  const [activeCaseStudyFilter, setActiveCaseStudyFilter] = useState<CaseStudyFilter>('all');
  const [activeCommunityFilter, setActiveCommunityFilter] = useState<CommunityFilter>('all');
  const [activeSkillChallengeFilter, setActiveSkillChallengeFilter] = useState<SkillChallengeFilter>('all');
  const [activeTrendsFilter, setActiveTrendsFilter] = useState<TrendsFilter>('all');

  const getNotesForCategory = (category: string, filter: string, subCategories: { [key:string]: string[] } ) => {
    const allNotes = notes.filter(note => note.category === category);
    if (filter === 'all') {
      return allNotes;
    }
    const titles = subCategories[filter as keyof typeof subCategories] || [];
    return allNotes.filter(note => titles.includes(note.title));
  }
  
  const getFilteredToolsCourses = () => {
    const allToolsCourses = courses.filter(course => course.category === 'tools-needed');
    if (activeToolsFilter === 'all') {
      return allToolsCourses;
    }
    const filterKey = activeToolsFilter as Exclude<ToolsFilter, 'all'>;
    return allToolsCourses.filter(course => course.toolCategory === filterKey);
  }

  return (
    <div className="uiux-page space-y-12">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="uiux-arrow-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'white' }} />
            <stop offset="100%" style={{ stopColor: '#ec4899' }} />
          </linearGradient>
        </defs>
      </svg>
      <style jsx global>{`
        .uiux-page .uiux-icon-gradient {
          background-image: linear-gradient(to bottom, #FFFFFF 45%, #ec4899 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
        }
        .uiux-page .pill-gradient {
          background-image: radial-gradient(circle, #FFFFFF 8%, #ec4899 100%);
        }
        .uiux-page .shadow-pink-500\\/20 {
           box-shadow: 0 10px 15px -3px rgba(236, 72, 153, 0.2), 0 4px 6px -2px rgba(236, 72, 153, 0.1);
        }
        .uiux-page .border-accent, .uiux-page .rounded-full.border-accent {
            border-color: #ec4899;
        }
        .uiux-page .bg-primary, .uiux-page .bg-gradient-to-r.from-purple-600.to-purple-500 {
            background-color: #ec4899;
        }
        .uiux-page .from-purple-600 {
           --tw-gradient-from: #ec4899;
           --tw-gradient-to: rgb(236 72 153 / 0);
        }
         .uiux-page .to-purple-500 {
           --tw-gradient-to: #ec4899;
        }
        .uiux-page .shadow-purple-500\\/30 {
            --tw-shadow-color: rgb(236 72 153 / 0.3);
        }
        .uiux-page .bg-gradient-to-b.from-\\[rgba\\(131\\,97\\,255\\,0\\.5\\)\\] {
            --tw-gradient-from: rgb(236 72 153 / 0.5);
        }
        .uiux-page .to-\\[rgba\\(55\\,6\\,235\\,0\\.5\\)\\] {
            --tw-gradient-to: rgb(236 72 153 / 0.5);
        }
        .uiux-page .shadow-\\[0_0_15px_rgba\\(131\\,97\\,255\\,0\\.5\\)\\] {
           --tw-shadow: 0 0 15px rgb(236 72 153 / 0.5);
           --tw-shadow-colored: 0 0 15px var(--tw-shadow-color);
           box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
        }
      `}</style>

      <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Button variant="ghost" size="icon" className="absolute top-6 left-4 z-10" onClick={() => router.back()}>
          <ArrowLeft style={{ stroke: 'url(#uiux-arrow-gradient)' }} strokeWidth="2" className="w-6 h-6" />
          <span className="sr-only">Back</span>
        </Button>
        <Image
          src={heroImage.url}
          alt="UI/UX Design with AI"
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
          <h1 className="text-6xl md:text-7xl font-wordmark" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #ec4899 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            UI/UX Design
          </h1>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-3xl font-headline uiux-icon-gradient mb-4 font-medium">Beginner Tutorials</h2>
           <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button 
                variant="outline"
                onClick={() => setActiveBeginnerFilter('all')}
                className={cn("h-10 rounded-full flex-shrink-0", activeBeginnerFilter === 'all' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                <LayoutGrid className="mr-2 h-4 w-4" />
                All
              </Button>
              <Button 
                variant="outline"
                onClick={() => setActiveBeginnerFilter('foundation')}
                className={cn("h-10 rounded-full flex-shrink-0", activeBeginnerFilter === 'foundation' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                <BookOpen className="mr-2 h-4 w-4" />
                Foundation of UI/UX
              </Button>
              <Button
                variant="outline"
                onClick={() => setActiveBeginnerFilter('ux')}
                className={cn("h-10 rounded-full flex-shrink-0", activeBeginnerFilter === 'ux' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                <BrainCircuit className="mr-2 h-4 w-4" />
                UX Fundamentals
              </Button>
              <Button
                variant="outline"
                onClick={() => setActiveBeginnerFilter('ui')}
                className={cn("h-10 rounded-full flex-shrink-0", activeBeginnerFilter === 'ui' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                <Palette className="mr-2 h-4 w-4" />
                UI Design Fundamentals
              </Button>
            </div>
            <ContentCarousel
              key="beginner-tutorials-carousel"
              title=""
              items={getNotesForCategory('beginner-tutorials', activeBeginnerFilter, beginnerTutorialsSubCategories)}
              itemType="note"
              selectedSkills={['UI/UX']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline uiux-icon-gradient mb-4 font-medium">Mini Projects</h2>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
            <Button
              variant="outline"
              onClick={() => setActiveMiniProjectFilter('all')}
              className={cn("h-10 rounded-full flex-shrink-0", activeMiniProjectFilter === 'all' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
              <LayoutGrid className="mr-2 h-4 w-4" />
              All Projects
            </Button>
            <Button
              variant="outline"
              onClick={() => setActiveMiniProjectFilter('beginner')}
              className={cn("h-10 rounded-full flex-shrink-0", activeMiniProjectFilter === 'beginner' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
              <Rocket className="mr-2 h-4 w-4" />
              Beginner Mini UI Projects
            </Button>
            <Button
              variant="outline"
              onClick={() => setActiveMiniProjectFilter('intermediate')}
              className={cn("h-10 rounded-full flex-shrink-0", activeMiniProjectFilter === 'intermediate' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
              <DraftingCompass className="mr-2 h-4 w-4" />
              Intermediate App Redesigns
            </Button>
            <Button
              variant="outline"
              onClick={() => setActiveMiniProjectFilter('advanced')}
              className={cn("h-10 rounded-full flex-shrink-0", activeMiniProjectFilter === 'advanced' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
              <Layers className="mr-2 h-4 w-4" />
              Advanced Multi-Screen Projects
            </Button>
          </div>
          <ContentCarousel
            key="mini-projects-carousel"
            title=""
            items={getNotesForCategory('mini-projects', activeMiniProjectFilter, miniProjectsSubCategories)}
            itemType="note"
            selectedSkills={['UI/UX']}
          />
        </section>

        <section>
          <h2 className="text-3xl font-headline uiux-icon-gradient mb-4 font-medium">Tools Needed</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button
                    variant="outline"
                    onClick={() => setActiveToolsFilter('all')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeToolsFilter === 'all' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <LayoutGrid className="mr-2 h-4 w-4" />
                    All Tools
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveToolsFilter('design')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeToolsFilter === 'design' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Palette className="mr-2 h-4 w-4" />
                    Design
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveToolsFilter('research')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeToolsFilter === 'research' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Search className="mr-2 h-4 w-4" />
                    Research
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveToolsFilter('testing')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeToolsFilter === 'testing' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Heart className="mr-2 h-4 w-4" />
                    Testing
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveToolsFilter('ai')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeToolsFilter === 'ai' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Cpu className="mr-2 h-4 w-4" />
                    AI Tools
                </Button>
            </div>
          <CircleCardCarousel title="" courses={getFilteredToolsCourses()} />
        </section>

        <section>
          <h2 className="text-3xl font-headline uiux-icon-gradient mb-4 font-medium">Case Studies</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button
                    variant="outline"
                    onClick={() => setActiveCaseStudyFilter('all')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeCaseStudyFilter === 'all' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <LayoutGrid className="mr-2 h-4 w-4" />
                    All
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveCaseStudyFilter('product')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeCaseStudyFilter === 'product' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Rocket className="mr-2 h-4 w-4" />
                    Product Redesigns
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveCaseStudyFilter('feature')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeCaseStudyFilter === 'feature' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <BarChart3 className="mr-2 h-4 w-4" />
                    Feature Improvements
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveCaseStudyFilter('process')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeCaseStudyFilter === 'process' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <BrainCircuit className="mr-2 h-4 w-4" />
                    Process & Usability
                </Button>
            </div>
            <ContentCarousel
              key="case-studies-carousel"
              title=""
              items={getNotesForCategory('case-studies', activeCaseStudyFilter, caseStudiesSubCategories)}
              itemType="note"
              selectedSkills={['UI/UX']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline uiux-icon-gradient mb-4 font-medium">Community Creations</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button
                    variant="outline"
                    onClick={() => setActiveCommunityFilter('all')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeCommunityFilter === 'all' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <LayoutGrid className="mr-2 h-4 w-4" />
                    All
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveCommunityFilter('challenges')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeCommunityFilter === 'challenges' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Trophy className="mr-2 h-4 w-4" />
                    Design Challenges
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveCommunityFilter('collaboration')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeCommunityFilter === 'collaboration' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Users className="mr-2 h-4 w-4" />
                    Collaboration
                </Button>
                 <Button
                    variant="outline"
                    onClick={() => setActiveCommunityFilter('creative')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeCommunityFilter === 'creative' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Lightbulb className="mr-2 h-4 w-4" />
                    Creative Challenges
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveCommunityFilter('analytical')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeCommunityFilter === 'analytical' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <SearchCheck className="mr-2 h-4 w-4" />
                    Analytical Challenges
                </Button>
            </div>
            <ContentCarousel
              key="community-creations-carousel"
              title=""
              items={getNotesForCategory('community-creations', activeCommunityFilter, communitySubCategories)}
              itemType="note"
              selectedSkills={['UI/UX']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline uiux-icon-gradient mb-4 font-medium">Skill Challenges</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button
                    variant="outline"
                    onClick={() => setActiveSkillChallengeFilter('all')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeSkillChallengeFilter === 'all' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <LayoutGrid className="mr-2 h-4 w-4" />
                    All
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveSkillChallengeFilter('time')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeSkillChallengeFilter === 'time' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Clock className="mr-2 h-4 w-4" />
                    Time-Bound
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveSkillChallengeFilter('creative')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeSkillChallengeFilter === 'creative' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Scissors className="mr-2 h-4 w-4" />
                    Creative Constraints
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveSkillChallengeFilter('analytical')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeSkillChallengeFilter === 'analytical' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <SearchCheck className="mr-2 h-4 w-4" />
                    UX-Focused Analytical
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveSkillChallengeFilter('component')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeSkillChallengeFilter === 'component' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Puzzle className="mr-2 h-4 w-4" />
                    Component & Interaction
                </Button>
            </div>
            <ContentCarousel
              key="skill-challenges-carousel"
              title=""
              items={getNotesForCategory('skill-challenges', activeSkillChallengeFilter, skillChallengeSubCategories)}
              itemType="note"
              selectedSkills={['UI/UX']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline uiux-icon-gradient mb-4 font-medium">Trends & Updates</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button
                    variant="outline"
                    onClick={() => setActiveTrendsFilter('all')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeTrendsFilter === 'all' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <LayoutGrid className="mr-2 h-4 w-4" />
                    All
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveTrendsFilter('visual')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeTrendsFilter === 'visual' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Palette className="mr-2 h-4 w-4" />
                    Visual Design
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveTrendsFilter('system')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeTrendsFilter === 'system' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Layers className="mr-2 h-4 w-4" />
                    System & Framework
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveTrendsFilter('interaction')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeTrendsFilter === 'interaction' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Zap className="mr-2 h-4 w-4" />
                    Interaction & Motion
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setActiveTrendsFilter('tech')}
                    className={cn("h-10 rounded-full flex-shrink-0", activeTrendsFilter === 'tech' ? "pill-gradient text-black font-semibold border-transparent" : "bg-transparent text-white border-accent font-semibold")}>
                    <Cpu className="mr-2 h-4 w-4" />
                    Technology & Behaviour
                </Button>
            </div>
            <ContentCarousel
              key="trends-updates-carousel"
              title=""
              items={getNotesForCategory('trends-updates', activeTrendsFilter, trendsSubCategories)}
              itemType="note"
              selectedSkills={['UI/UX']}
            />
        </section>

      </div>
    </div>
  );
}
