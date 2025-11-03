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

  const colorMap: { [key: string]: string } = {
    'from-purple-500': '#a855f7',
    'to-indigo-600': '#4f46e5',
    'from-pink-500': '#ec4899',
    'to-red-500': '#ef4444',
    'from-cyan-400': '#22d3ee',
    'to-sky-500': '#0ea5e9',
    'from-orange-400': '#fb923c',
    'to-amber-500': '#f59e0b',
    'from-blue-500': '#3b82f6',
    'to-sky-600': '#0284c7',
    'from-green-500': '#22c55e',
    'to-emerald-600': '#059669',
    'from-rose-500': '#f43f5e',
    'to-red-600': '#dc2626',
    'from-fuchsia-500': '#d946ef',
    'to-pink-600': '#db2777',
    'from-yellow-500': '#eab308',
    'to-amber-600': '#d97706',
    'from-indigo-400': '#818cf8',
    'to-purple-500': '#a855f7',
  };

  const [fromColorClass, toColorClass] = skill.gradient.split(' ');
  const fromColor = colorMap[fromColorClass] || '#000';
  const toColor = colorMap[toColorClass] || '#000';

  const style = {
    backgroundImage: `linear-gradient(to bottom right, ${fromColor}, ${toColor})`,
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent navigation if the click is coming from within the skill selector
    if (!(e.currentTarget.closest('[data-skill-selector-card]'))) {
      router.push(`/skills/${skill.id}`);
    }
  };

  return (
    <Card
      onClick={handleClick}
      className={cn(
        'group aspect-[16/9] cursor-pointer overflow-hidden rounded-xl p-4 text-white transition-all hover:-translate-y-1 hover:shadow-2xl flex items-center justify-center'
      )}
      style={style}
    >
      <h3 className="text-base font-bold text-center">{skill.name}</h3>
    </Card>
  );
}
