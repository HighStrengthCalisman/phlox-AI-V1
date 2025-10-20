'use client';

import { useRouter } from 'next/navigation';
import type { Skill } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  const router = useRouter();

  return (
    <Card
      onClick={() => router.push(`/skills/${skill.id}`)}
      className={cn(
        'group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl p-4 text-white transition-all hover:-translate-y-1 hover:shadow-2xl',
        `bg-gradient-to-br ${skill.gradient}`
      )}
    >
      <div className="flex h-full flex-col justify-between">
        <h3 className="text-lg font-bold font-headline">{skill.name}</h3>
        <div className="flex justify-end">
          <ArrowRight className="h-6 w-6 opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
      </div>
    </Card>
  );
}
