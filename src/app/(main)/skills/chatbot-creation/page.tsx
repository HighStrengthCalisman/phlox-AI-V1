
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
    BookOpen, LayoutGrid, Cpu, BrainCircuit, Users, BarChart3, TrendingUp, FlaskConical, Lightbulb, Zap, Clock, SearchCheck, Puzzle, Trophy, ArrowLeft, Server, Wrench, Shield, Workflow, FolderKanban, UsersRound, Hand, BarChart, BotMessageSquare, Mailbox, Shapes, MessageSquareHeart, Award, Timer, Target, User, Briefcase, Database, Rocket, DraftingCompass, Layers, Search, Heart, Code, Folder, Users2, LineChart, FileText, Router, Filter, List, Asterisk, Languages, Settings, Bot, HardDrive, Video, Mic, PenTool, GitBranch, Laptop, Megaphone, Palette, File, Star, Milestone, ThumbsUp, Sparkles, BookCopy, TestTube, Share2, MessageSquare, Camera
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { Skill } from '@/lib/types';

export default function ChatbotCreationPage() {
  const router = useRouter();
  const skill = skills.find(s => s.id === 'chatbot-creation') as Skill | undefined;
  // @ts-ignore
  const heroImage = placeholderImages.skills['chatbot-creation'];
  
  if (!skill) {
    return null; // Or some fallback UI
  }
  
  const titleStyle = {
    background: `linear-gradient(to bottom, #FFFFFF 45%, ${skill.gradient.to} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  const getNotesForCategory = (category: string, filter: string) => {
    // This is a placeholder. In a real app you'd fetch this data.
    return notes.filter(n => n.tags.includes('NLP')).slice(0,5);
  }

  const getFilteredToolsCourses = () => {
     // This is a placeholder. In a real app you'd fetch this data.
    return courses.filter(c => c.type === 'circle').slice(0, 7);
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
        {/* Placeholder sections. These would be built out with real data and filters. */}
        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Beginner Tutorials</h2>
            <ContentCarousel
              key="beginner-tutorials-chatbot-carousel"
              title=""
              items={getNotesForCategory('beginner-tutorials-da', 'all')}
              itemType="note"
              selectedSkills={['Chatbot Creation']}
            />
        </section>
        <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Mini Projects</h2>
            <ContentCarousel
              key="mini-projects-chatbot-carousel"
              title=""
              items={getNotesForCategory('mini-projects-da', 'all')}
              itemType="note"
              selectedSkills={['Chatbot Creation']}
            />
        </section>
         <section>
          <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">Tools Needed</h2>
            <CircleCardCarousel
              key="tools-needed-chatbot-carousel"
              title=""
              courses={getFilteredToolsCourses()}
            />
        </section>
      </div>
    </div>
  );
}
