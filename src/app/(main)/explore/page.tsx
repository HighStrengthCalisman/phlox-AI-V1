'use client';

import { SkillCard } from '@/components/explore/SkillCard';
import { Input } from '@/components/ui/input';
import { skills } from '@/lib/data';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSkills = skills.filter(skill =>
    skill.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline icon-gradient">Explore</h1>
        <p className="mt-2 text-muted-foreground">
          Discover new courses and content by searching or selecting a skill.
        </p>
      </div>
      <div className="relative pt-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for courses, topics, or skills.."
              className="h-12 w-full rounded-lg border-primary/20 bg-card pl-12 text-base placeholder:text-muted-foreground search-gradient text-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {filteredSkills.map(skill => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </div>
    </div>
  );
}
