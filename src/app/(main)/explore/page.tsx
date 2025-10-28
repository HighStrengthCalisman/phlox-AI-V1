'use client';

import { SkillCard } from '@/components/explore/SkillCard';
import { Input } from '@/components/ui/input';
import { skills } from '@/lib/data';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { SearchOverlay } from '@/components/home/SearchOverlay';

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const filteredSkills = skills.filter(skill =>
    skill.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <SearchOverlay open={isSearchOpen} onOpenChange={setIsSearchOpen} />
      <div>
        <h1 className="text-4xl font-bold font-headline icon-gradient">Explore</h1>
        <p className="mt-2 text-muted-foreground">
          Discover new courses and content by searching or selecting a skill.
        </p>
      </div>
      <div className="relative pt-4">
          <Button
            variant="outline"
            className="search-gradient relative w-full justify-start text-white border border-primary"
            onClick={() => setIsSearchOpen(true)}
          >
            <Search className="mr-2 h-4 w-4" />
            Search courses, templates, and more...
          </Button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {filteredSkills.map(skill => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </div>
    </div>
  );
}
