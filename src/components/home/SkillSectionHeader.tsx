// src/components/home/SkillSectionHeader.tsx
'use client';

import { useMemo } from 'react';
import { UserProfile } from '@/lib/types';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Pencil } from 'lucide-react';
import { courses } from '@/lib/data';
import { GradientSearchIcon } from '../shared/GradientSearchIcon';

interface SkillSectionHeaderProps {
  userProfile: UserProfile;
  selectedSkills: string[];
  onEdit: () => void;
}

export function SkillSectionHeader({
  userProfile,
  selectedSkills,
  onEdit,
}: SkillSectionHeaderProps) {
  const progress = useMemo(() => {
    const relevantCourses = courses.filter(c => selectedSkills.includes(c.skill));
    const purchasedRelevantCourses = relevantCourses.filter(c =>
      userProfile.purchasedCourses.includes(c.id)
    );
    if (relevantCourses.length === 0) return 0;
    return (purchasedRelevantCourses.length / relevantCourses.length) * 100;
  }, [selectedSkills, userProfile.purchasedCourses]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-headline icon-gradient font-medium">Skill Section</h2>
        <p className="text-muted-foreground">
          Modules, tools, and challenges curated for you
        </p>
      </div>

      <div className="relative">
        <Input
          placeholder="Search in your journey..."
          className="search-gradient h-10 rounded-full border-primary/50 pl-10 text-sm placeholder:text-muted-foreground/50"
        />
        <div className="absolute left-3 top-1/2 -translate-y-1/2">
            <GradientSearchIcon className="h-5 w-5" />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium">
          <span className="text-muted-foreground">Your Progress</span>
          <span className="text-primary">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {selectedSkills.map(skill => (
          <Badge key={skill} variant="secondary" className="text-sm">
            {skill}
          </Badge>
        ))}
        <Button variant="ghost" size="icon" onClick={onEdit} className="h-7 w-7">
          <Pencil className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
