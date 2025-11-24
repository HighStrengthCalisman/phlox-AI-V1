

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
import { 
    BookOpen, LayoutGrid, Palette, Rocket, DraftingCompass, Layers, Search, Heart, Cpu, BrainCircuit, Users, BarChart3, TrendingUp, FlaskConical, Lightbulb, Zap, Clock, Scissors, SearchCheck, Puzzle, Trophy, ArrowLeft, Phone, Server, Wrench, Shield, Workflow, FolderKanban, UsersRound, Hand, BarChart, BotMessageSquare, Mailbox, Shapes, MessageSquareHeart, Award, Timer, Target, User, Briefcase, Database
} from 'lucide-react';
import { useRouter } from 'next/navigation';

type BeginnerFilter = 'all' | 'understanding' | 'platforms' | 'technical' | 'performance';
type MiniProjectFilter = 'all' | 'simple' | 'outbound' | 'personalization' | 'handoff';
type ToolsFilter = 'all' | 'core' | 'services' | 'essentials' | 'scaling';
type CaseStudyFilter = 'all' | 'business' | 'scale' | 'personalization' | 'analytics';
type CommunityFilter = 'all' | 'campaign' | 'assistant' | 'demo' | 'handoff';
type SkillChallengeFilter = 'all' | 'beginner' | 'intermediate' | 'advanced';
type TrendsFilter = 'all' | 'assistant' | 'platform' | 'ops' | 'data';

const beginnerTutorialsSubCategories: { [key: string]: string[] } = {
    understanding: [
        'What is Voice AI? (chat → phone, TTS + STT + LLM)',
        'Static assistants — concept & simple use cases',
        'Transient assistants — simple explanation & why they’re powerful',
    ],
    platforms: [
        'VAPI vs Retell: what they are & when to use each',
        'How inbound/outbound call flows work',
        'How to get your first phone number (VAPI/Twilio/porting)',
    ],
    technical: [
        'Webhooks & server URL (mental model, no coding needed)',
        'Basic assistant JSON — what it represents',
        'STT/transcriber basics (Deepgram overview)',
        'TTS/voice provider basics (11Labs / PlayHT overview)',
    ],
    performance: [
        'Latency, tokens, and cost — impact on real calls',
        'Human-in-the-loop & warm transfer basics',
        'Dynamic variables — what they are & why they matter',
        'Intro to outbound campaigns (source → automation → agent)',
        'Safety basics: medical/legal disclaimers + human fallback',
    ],
};

const miniProjectsSubCategories: { [key: string]: string[] } = {
    simple: [
        'Inbound receptionist (greet → collect name → end)',
        'Appointment booking agent (single prompt flow)',
    ],
    outbound: [
        'Outbound callback bot from Google Sheet (Make.com)',
        'Lead-qualifier agent → send data to Sheets/CRM',
        'Missed-call callback campaign (not-called → called logic)',
    ],
    personalization: [
        'Personalized greeting via caller ID (first_name var)',
        'Multilingual voice agent (language selection variable)',
    ],
    handoff: [
        'Transfer-to-human demo (cold vs warm transfer)',
        'End-of-call report pipeline: transcript → summary → dashboard',
        'Dynamic variable insertion in outbound prompts',
        'Simple outbound campaign respecting concurrency limits (20 calls)',
    ],
};

const toolsNeededSubCategories: { [key: string]: string[] } = {
    core: [
        'VAPI', 'Retell AI', 'Make.com', 'Zapier', 'Google Sheets', 'CSV', 'HubSpot', 'Airtable', 'Notion', 'Salesforce'
    ],
    services: [
        'Deepgram (STT)', '11Labs (TTS)', 'PlayHT (TTS)', 'OpenAI GPT models'
    ],
    essentials: [
        'Webhook.site', 'Pipedream', 'Postman', 'Insomnia', 'VS Code JSON Editor'
    ],
    scaling: [
        'Amazon S3 (call recordings)', 'Google Cloud Storage', 'Looker Studio', 'Google Data Studio', 'Airtable Interfaces', 'HubSpot Reports'
    ]
};

const caseStudiesSubCategories: { [key: string]: string[] } = {
    business: [
        'Missed-call callback for trades business',
        'Appointment confirmations + reminders (outbound)',
        'Clinic receptionist (empathy-first + transfer flow)',
    ],
    scale: [
        '15,000 calls/day outbound campaign (limits & design patterns)',
        'High-concurrency campaign with safe retry + “called” status',
    ],
    personalization: [
        'Lead qualification funnel (extract → convert)',
        'Personalized follow-ups (CRM lookup → dynamic prompt)',
        'Caller-history injection for personalized inbound calls',
    ],
    analytics: [
        'Post-call analytics → summary → dashboard',
        'Multi-agent flow: receptionist → transfer → human (warm handoff)',
    ],
};

const communitySubCategories: { [key: string]: string[] } = {
    campaign: [
        'Outbound campaign templates (Make + Sheets)',
        'Lead follow-up funnel (sheet + assistant)',
    ],
    assistant: [
        'Inbound dynamic-variable template (webhook → vars)',
        '“First-name personalization” pack',
        'Language switching starter template',
    ],
    demo: [
        'Pizza-order phone demo',
        'Appointment-booking assistant (clinic ready)',
    ],
    handoff: [
        'Warm transfer cookbook',
        'Call summary collector template',
        'Exported ready-to-import assistant files',
    ],
};

const skillChallengesSubCategories: { [key: string]: string[] } = {
    beginner: [
        'Simple receptionist (extract name + reason)',
        'Trigger one outbound call from a Sheet using Make',
        'Add an end-of-call thank-you message + hangup',
    ],
    intermediate: [
        'Insert {{first_name}} + {{current_time}} dynamically in the prompt',
        'Campaign: update Lead Status → "called"',
        'Capture transcript + post summary to Sheet',
    ],
    advanced: [
        'Build a transient assistant pulling CRM data',
        'Implement warm transfer (AI → human with debrief)',
        'Outbound campaign with concurrency limit (20 max) + no recalls',
    ],
};

const trendsSubCategories: { [key: string]: string[] } = {
    assistant: [
        'Transient assistants outperforming static ones',
        'Dynamic variables powering personalization',
    ],
    platform: [
        'Make.com/no-code becoming the glue of voice pipelines',
        'Low-latency real-time LLMs improving live calls',
        'Improved TTS (Sonic/11Labs-level natural speech)',
    ],
    ops: [
        'Automated post-call summaries becoming standard',
        'Rate limits & concurrency shaping campaign design',
    ],
    data: [
        'CSV/Sheets used as cheap scalable lead stores',
        'Ethical compliance: disclaimers + human fallback required',
        'Community templates accelerating development',
    ],
};


export default function VoiceAiPage() {
  const router = useRouter();
  const heroImage = placeholderImages.skills['voice-ai'];
  
  const [activeBeginnerFilter, setActiveBeginnerFilter] = useState<BeginnerFilter>('all');
  const [activeMiniProjectFilter, setActiveMiniProjectFilter] = useState<MiniProjectFilter>('all');
  const [activeToolsFilter, setActiveToolsFilter] = useState<ToolsFilter>('all');
  const [activeCaseStudyFilter, setActiveCaseStudyFilter] = useState<CaseStudyFilter>('all');
  const [activeCommunityFilter, setActiveCommunityFilter] = useState<CommunityFilter>('all');
  const [activeSkillChallengeFilter, setActiveSkillChallengeFilter] = useState<SkillChallengeFilter>('all');
  const [activeTrendsFilter, setActiveTrendsFilter] = useState<TrendsFilter>('all');

  const getNotesForCategory = (category: string, filter: string, subCategories: { [key:string]: string[] } ) => {
    const allNotes = notes.filter(note => note.category === category && note.subCategory === filter);
     if (filter === 'all') {
      return notes.filter(note => note.category === category);
    }
    return allNotes;
  }

  const getFilteredToolsCourses = () => {
    const allToolsCourses = courses.filter(course => course.category === 'tools-needed-voice');
    if (activeToolsFilter === 'all') {
      return allToolsCourses;
    }
    return allToolsCourses.filter(course => course.toolCategory === activeToolsFilter);
  }
  
  return (
    <div className="space-y-12">
       <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Button variant="ghost" size="icon" className="absolute top-6 left-4 z-10" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6 text-white" />
          <span className="sr-only">Back</span>
        </Button>
        <Image
          src={heroImage.url}
          alt="Voice AI"
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
          <h1 className="text-6xl md:text-7xl font-wordmark" style={{ background: 'linear-gradient(to bottom, #FFFFFF 45%, #2dd4bf 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Voice AI
          </h1>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-3xl font-headline uiux-icon-gradient mb-4 font-medium">Beginner Tutorials</h2>
           <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveBeginnerFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeBeginnerFilter === 'all' && "bg-primary text-primary-foreground")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveBeginnerFilter('understanding')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeBeginnerFilter === 'understanding' && "bg-primary text-primary-foreground")}> <BrainCircuit className="mr-2 h-4 w-4" /> Understanding Voice AI </Button>
              <Button onClick={() => setActiveBeginnerFilter('platforms')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeBeginnerFilter === 'platforms' && "bg-primary text-primary-foreground")}> <Server className="mr-2 h-4 w-4" /> Platforms & System Roles </Button>
              <Button onClick={() => setActiveBeginnerFilter('technical')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeBeginnerFilter === 'technical' && "bg-primary text-primary-foreground")}> <Wrench className="mr-2 h-4 w-4" /> Technical Basics </Button>
              <Button onClick={() => setActiveBeginnerFilter('performance')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeBeginnerFilter === 'performance' && "bg-primary text-primary-foreground")}> <Shield className="mr-2 h-4 w-4" /> Performance, Cost & Safety </Button>
            </div>
            <ContentCarousel
              key="beginner-tutorials-voice-carousel"
              title=""
              items={getNotesForCategory('beginner-tutorials-voice', activeBeginnerFilter, beginnerTutorialsSubCategories)}
              itemType="note"
              selectedSkills={['Voice AI']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline uiux-icon-gradient mb-4 font-medium">Mini Projects</h2>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
              <Button onClick={() => setActiveMiniProjectFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeMiniProjectFilter === 'all' && "bg-primary text-primary-foreground")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
              <Button onClick={() => setActiveMiniProjectFilter('simple')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeMiniProjectFilter === 'simple' && "bg-primary text-primary-foreground")}> <Rocket className="mr-2 h-4 w-4" /> Simple Assistants </Button>
              <Button onClick={() => setActiveMiniProjectFilter('outbound')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeMiniProjectFilter === 'outbound' && "bg-primary text-primary-foreground")}> <Phone className="mr-2 h-4 w-4" /> Outbound & Automations </Button>
              <Button onClick={() => setActiveMiniProjectFilter('personalization')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeMiniProjectFilter === 'personalization' && "bg-primary text-primary-foreground")}> <User className="mr-2 h-4 w-4" /> Personalization & Language </Button>
              <Button onClick={() => setActiveMiniProjectFilter('handoff')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeMiniProjectFilter === 'handoff' && "bg-primary text-primary-foreground")}> <UsersRound className="mr-2 h-4 w-4" /> Human Handoff & Reporting </Button>
          </div>
          <ContentCarousel
            key="mini-projects-voice-carousel"
            title=""
            items={getNotesForCategory('mini-projects-voice', activeMiniProjectFilter, miniProjectsSubCategories)}
            itemType="note"
            selectedSkills={['Voice AI']}
          />
        </section>

        <section>
          <h2 className="text-3xl font-headline uiux-icon-gradient mb-4 font-medium">Tools Needed</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveToolsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeToolsFilter === 'all' && "bg-primary text-primary-foreground")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveToolsFilter('core')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeToolsFilter === 'core' && "bg-primary text-primary-foreground")}> <Server className="mr-2 h-4 w-4" /> Core Platforms </Button>
                <Button onClick={() => setActiveToolsFilter('services')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeToolsFilter === 'services' && "bg-primary text-primary-foreground")}> <Workflow className="mr-2 h-4 w-4" /> Supporting Services </Button>
                <Button onClick={() => setActiveToolsFilter('essentials')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeToolsFilter === 'essentials' && "bg-primary text-primary-foreground")}> <Wrench className="mr-2 h-4 w-4" /> Dev / No-Code Essentials </Button>
                <Button onClick={() => setActiveToolsFilter('scaling')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeToolsFilter === 'scaling' && "bg-primary text-primary-foreground")}> <TrendingUp className="mr-2 h-4 w-4" /> Optional / Analytics & Scaling </Button>
            </div>
            <CircleCardCarousel
              key="tools-needed-voice-carousel"
              title=""
              courses={getFilteredToolsCourses()}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline uiux-icon-gradient mb-4 font-medium">Case Studies</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCaseStudyFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeCaseStudyFilter === 'all' && "bg-primary text-primary-foreground")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCaseStudyFilter('business')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeCaseStudyFilter === 'business' && "bg-primary text-primary-foreground")}> <Briefcase className="mr-2 h-4 w-4" /> Business Use Cases </Button>
                <Button onClick={() => setActiveCaseStudyFilter('scale')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeCaseStudyFilter === 'scale' && "bg-primary text-primary-foreground")}> <BarChart3 className="mr-2 h-4 w-4" /> High-Scale & Operations </Button>
                <Button onClick={() => setActiveCaseStudyFilter('personalization')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeCaseStudyFilter === 'personalization' && "bg-primary text-primary-foreground")}> <User className="mr-2 h-4 w-4" /> Personalization Systems </Button>
                <Button onClick={() => setActiveCaseStudyFilter('analytics')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeCaseStudyFilter === 'analytics' && "bg-primary text-primary-foreground")}> <FolderKanban className="mr-2 h-4 w-4" /> Analytics & Multi-Agent Patterns </Button>
            </div>
            <ContentCarousel
              key="case-studies-voice-carousel"
              title=""
              items={getNotesForCategory('case-studies-voice', activeCaseStudyFilter, caseStudiesSubCategories)}
              itemType="note"
              selectedSkills={['Voice AI']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline uiux-icon-gradient mb-4 font-medium">Community Creations</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveCommunityFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeCommunityFilter === 'all' && "bg-primary text-primary-foreground")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveCommunityFilter('campaign')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeCommunityFilter === 'campaign' && "bg-primary text-primary-foreground")}> <Mailbox className="mr-2 h-4 w-4" /> Campaign & Funnel Templates </Button>
                <Button onClick={() => setActiveCommunityFilter('assistant')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeCommunityFilter === 'assistant' && "bg-primary text-primary-foreground")}> <BotMessageSquare className="mr-2 h-4 w-4" /> Assistant & Variable Templates </Button>
                 <Button onClick={() => setActiveCommunityFilter('demo')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeCommunityFilter === 'demo' && "bg-primary text-primary-foreground")}> <FlaskConical className="mr-2 h-4 w-4" /> Fun & Demo Templates </Button>
                <Button onClick={() => setActiveCommunityFilter('handoff')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeCommunityFilter === 'handoff' && "bg-primary text-primary-foreground")}> <Hand className="mr-2 h-4 w-4" /> Handoff & Summary Systems </Button>
            </div>
            <ContentCarousel
              key="community-creations-voice-carousel"
              title=""
              items={getNotesForCategory('community-creations-voice', activeCommunityFilter, communitySubCategories)}
              itemType="note"
              selectedSkills={['Voice AI']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline uiux-icon-gradient mb-4 font-medium">Skill Challenges</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveSkillChallengeFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeSkillChallengeFilter === 'all' && "bg-primary text-primary-foreground")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('beginner')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeSkillChallengeFilter === 'beginner' && "bg-primary text-primary-foreground")}> <Rocket className="mr-2 h-4 w-4" /> Beginner </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('intermediate')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeSkillChallengeFilter === 'intermediate' && "bg-primary text-primary-foreground")}> <DraftingCompass className="mr-2 h-4 w-4" /> Intermediate </Button>
                <Button onClick={() => setActiveSkillChallengeFilter('advanced')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeSkillChallengeFilter === 'advanced' && "bg-primary text-primary-foreground")}> <Trophy className="mr-2 h-4 w-4" /> Advanced </Button>
            </div>
            <ContentCarousel
              key="skill-challenges-voice-carousel"
              title=""
              items={getNotesForCategory('skill-challenges-voice', activeSkillChallengeFilter, skillChallengesSubCategories)}
              itemType="note"
              selectedSkills={['Voice AI']}
            />
        </section>

        <section>
          <h2 className="text-3xl font-headline uiux-icon-gradient mb-4 font-medium">Trends & Updates</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                <Button onClick={() => setActiveTrendsFilter('all')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeTrendsFilter === 'all' && "bg-primary text-primary-foreground")}> <LayoutGrid className="mr-2 h-4 w-4" /> All </Button>
                <Button onClick={() => setActiveTrendsFilter('assistant')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeTrendsFilter === 'assistant' && "bg-primary text-primary-foreground")}> <MessageSquareHeart className="mr-2 h-4 w-4" /> Assistant & Intelligence </Button>
                <Button onClick={() => setActiveTrendsFilter('platform')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeTrendsFilter === 'platform' && "bg-primary text-primary-foreground")}> <Layers className="mr-2 h-4 w-4" /> Platform & Infrastructure </Button>
                <Button onClick={() => setActiveTrendsFilter('ops')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeTrendsFilter === 'ops' && "bg-primary text-primary-foreground")}> <BarChart className="mr-2 h-4 w-4" /> Analytics & Operations </Button>
                <Button onClick={() => setActiveTrendsFilter('data')} variant="outline" className={cn("h-10 rounded-full flex-shrink-0", activeTrendsFilter === 'data' && "bg-primary text-primary-foreground")}> <Database className="mr-2 h-4 w-4" /> Data & Growth </Button>
            </div>
            <ContentCarousel
              key="trends-updates-voice-carousel"
              title=""
              items={getNotesForCategory('trends-updates-voice', activeTrendsFilter, trendsSubCategories)}
              itemType="note"
              selectedSkills={['Voice AI']}
            />
        </section>

      </div>
    </div>
  );
}

    
