
'use client';

import { SkillCard } from '@/components/explore/SkillCard';
import { skills } from '@/lib/data';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { GradientSearchIcon } from '@/components/shared/GradientSearchIcon';

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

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
      <motion.div className="relative pt-4">
          <Button
            variant="outline"
            className="search-gradient relative w-full justify-start text-white border-2 border-primary/50 h-10 text-sm"
            onClick={() => router.push('/search')}
          >
            <GradientSearchIcon className="mr-2" />
            Search courses, templates, and more...
          </Button>
      </motion.div>
      <div className="grid grid-cols-2 gap-4">
        {filteredSkills.map(skill => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </div>
    </div>
  );
}

    