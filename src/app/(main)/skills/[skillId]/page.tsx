

'use client';

import { notFound } from 'next/navigation';
import { skills, notes } from '@/lib/data';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import React from 'react';
import { ContentCarousel } from '@/components/home/ContentCarousel';
import type { Skill } from '@/lib/types';
import { cn } from '@/lib/utils';

export default function SkillPage({ params }: { params: { skillId: string } }) {
  const resolvedParams = React.use(params);
  const skill = skills.find(s => s.id === resolvedParams.skillId) as Skill | undefined;

  if (!skill) {
    notFound();
  }
  
  if (skill.id === 'vibecoding' || skill.id === 'uiux' || skill.id === 'voice-ai' || skill.id === 'visual-generation' || skill.id === 'automation-generation' || skill.id === 'content-writing' || skill.id === 'marketing-ads' || skill.id === 'social-media' || skill.id === 'data-analysis') {
    // These pages have dedicated files
    notFound();
  }

  // @ts-ignore
  const heroImage = placeholderImages.skills[skill.id] || placeholderImages.skills['vibecoding'];

  const sections = [
    { title: 'Introduction', category: 'basics' },
    { title: 'Advanced Techniques', category: 'demanded' },
    { title: 'Tools & Platforms', category: 'tools' },
    { title: 'Project-Based Learning', category: 'projects' },
    { title: 'Community Creations', category: 'community' },
    { title: 'Career Paths', category: 'career' },
  ];

  const getNotesForCategory = (category: string) => {
    // This is a mock filter. In a real app, notes would be better tagged.
    // We'll filter by category and ensure it relates to the current skill.
    const categoryNotes = notes.filter(note => note.category === category);
    
    // Simple logic to associate some notes with the skill
    const skillNotes = categoryNotes.filter(note => note.tags.some(tag => skill.name.includes(tag) || tag.includes(skill.name.split(' ')[0])));

    if (skillNotes.length > 0) return skillNotes;

    // Fallback to just category notes if no specific skill notes found
    return categoryNotes.slice(0, 5); // Limit to 5 to avoid overwhelming the user
  }
  
  const titleStyle = {
    background: `linear-gradient(to bottom, #FFFFFF 45%, ${skill.gradient.to} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  const isAutomationGeneration = skill.id === 'automation-generation';
  const isContentWriting = skill.id === 'content-writing';
  const isMarketingAds = skill.id === 'marketing-ads';
  const isSocialMedia = skill.id === 'social-media';
  const isDataAnalysis = skill.id === 'data-analysis';
  const isPresentationsDocs = skill.id === 'presentations-docs';


  return (
    <div className="space-y-12">
      <div className="relative h-[350px] w-screen overflow-hidden -translate-x-1/2 left-1/2 -mt-8">
        <Image
          src={heroImage.url}
          alt={skill.name}
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8">
            {isAutomationGeneration ? (
              <div className="flex flex-col" style={{lineHeight: '1'}}>
                <h1 className="font-wordmark text-6xl md:text-7xl" style={titleStyle}>Automation</h1>
                <h1 className="font-wordmark text-6xl md:text-7xl" style={titleStyle}>Generation</h1>
              </div>
            ) : isContentWriting ? (
              <div className="flex flex-col" style={{lineHeight: '1'}}>
                <h1 className="font-wordmark text-5xl md:text-6xl" style={titleStyle}>Content Writing</h1>
                <h2 className="font-wordmark text-5xl md:text-6xl" style={titleStyle}>with AI</h2>
              </div>
            ) : isMarketingAds ? (
                <div className="flex flex-col" style={{lineHeight: '1'}}>
                    <h1 className="font-wordmark text-5xl md:text-6xl" style={titleStyle}>AI for Marketing</h1>
                    <h1 className="font-wordmark text-5xl md:text-6xl" style={titleStyle}>& Ads</h1>
                </div>
            ) : isSocialMedia ? (
                <div className="flex flex-col" style={{lineHeight: '1'}}>
                    <h1 className="font-wordmark text-5xl md:text-6xl" style={titleStyle}>AI for Social</h1>
                    <h1 className="font-wordmark text-5xl md:text-6xl" style={titleStyle}>Media Content</h1>
                </div>
            ) : isDataAnalysis ? (
                <div className="flex flex-col" style={{lineHeight: '1'}}>
                    <h1 className="font-wordmark text-5xl md:text-6xl" style={titleStyle}>Data Analysis</h1>
                    <h2 className="font-wordmark text-5xl md:text-6xl" style={titleStyle}>with AI</h2>
                </div>
            ) : isPresentationsDocs ? (
                 <div className="flex flex-col" style={{lineHeight: '1'}}>
                    <h1 className="font-wordmark text-5xl md:text-6xl" style={titleStyle}>AI for</h1>
                    <h1 className="font-wordmark text-5xl md:text-6xl" style={titleStyle}>Presentations</h1>
                    <h1 className="font-wordmark text-5xl md:text-6xl" style={titleStyle}>&amp; Documents</h1>
                </div>
            ) : (
               <h1 className="text-6xl md:text-7xl font-wordmark" style={titleStyle}>
                {skill.name}
            </h1>
            )}
        </div>
      </div>

       <div className="space-y-10">
        {sections.map(section => {
            const sectionNotes = getNotesForCategory(section.category);
            if (sectionNotes.length === 0) return null;
            return (
              <ContentCarousel
                key={section.title}
                title={section.title}
                items={sectionNotes}
                itemType="note"
                selectedSkills={[skill.name]} // Pass current skill for potential filtering
              />
            )
        })}
      </div>
    </div>
  );
}
