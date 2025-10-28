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

  return (
    <Card
      onClick={() => router.push(`/skills/${skill.id}`)}
      className={cn(
        'group aspect-[16/9] cursor-pointer overflow-hidden rounded-xl p-4 text-white transition-all hover:-translate-y-1 hover:shadow-2xl flex items-center justify-center',
        skill.gradient
      )}
    >
      <h3 className="text-base font-bold text-center">{skill.name}</h3>
    </Card>
  );
}
