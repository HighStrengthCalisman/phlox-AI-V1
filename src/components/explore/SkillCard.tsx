
'use client';

import { useRouter } from 'next/navigation';
import type { Skill } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent navigation if the click is coming from within the skill selector
    if (e.currentTarget.closest('[data-skill-selector-card]')) {
      return;
    }
    
    if (skill.id === 'vibecoding') {
      router.push(`/skills/vibecoding`);
    } else if (skill.id === 'uiux') {
      router.push('/skills/uiux');
    } else if (skill.id === 'voice-ai') {
      router.push('/skills/voice-ai');
    } else {
      router.push(`/skills/${skill.id}`);
    }
  };

  const gradientMap: { [key: string]: { from: string; to: string } } = {
    'vibecoding': { from: '#a855f7', to: '#4f46e5' },
    'uiux': { from: '#ec4899', to: '#f43f5e' },
    'voice-ai': { from: '#2dd4bf', to: '#06b6d4' },
    'visual-generation': { from: '#f59e0b', to: '#f97316' },
    'automation-generation': { from: '#60a5fa', to: '#0ea5e9' },
    'content-writing': { from: '#22c55e', to: '#10b981' },
    'marketing-ads': { from: '#ef4444', to: '#e11d48' },
    'social-media': { from: '#d946ef', to: '#ec4899' },
    'data-analysis': { from: '#facc15', to: '#f59e0b' },
    'presentations-docs': { from: '#818cf8', to: '#3b82f6' },
    'chatbot-creation': { from: '#38bdf8', to: '#06b6d4' },
    'business-productivity': { from: '#a3e635', to: '#22c55e' },
    'research-learning': { from: '#fb923c', to: '#ef4444' },
    'personal-branding': { from: '#8b5cf6', to: '#d946ef' },
    'video-editing': { from: '#22d3ee', to: '#14b8a6' },
    'music-audio': { from: '#fb7185', to: '#ec4899' },
    'e-commerce': { from: '#3b82f6', to: '#8b5cf6' },
    'everyday-life': { from: '#34d399', to: '#22c55e' },
  };

  const gradient = gradientMap[skill.id] || { from: '#a855f7', to: '#4f46e5' };

  const style = {
    backgroundImage: `linear-gradient(to bottom right, ${gradient.from}, ${gradient.to})`,
  };

  return (
    <div
      onClick={handleClick}
      className={cn(
        'group aspect-video cursor-pointer rounded-2xl p-px transition-all hover:-translate-y-1 bg-gradient-to-b from-[rgba(131,97,255,0.5)] to-[rgba(55,6,235,0.5)] shadow-[0_0_15px_rgba(131,97,255,0.5)]'
      )}
    >
      <Card
        className='h-full w-full flex items-center justify-center !border-none !shadow-none'
        style={style}
      >
        <h3 className="text-base font-bold text-center text-white">{skill.name}</h3>
      </Card>
    </div>
  );
}
