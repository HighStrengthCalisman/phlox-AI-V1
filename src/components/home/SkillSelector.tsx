// src/components/home/SkillSelector.tsx
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { skills } from '@/lib/data';
import { SkillCard } from '@/components/explore/SkillCard';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

interface SkillSelectorProps {
  onSkillsSelected: (selectedSkills: string[]) => void;
}

export function SkillSelector({ onSkillsSelected }: SkillSelectorProps) {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [showError, setShowError] = useState(false);

  const handleSkillClick = (skillName: string) => {
    setSelectedSkills(prev => {
      const isSelected = prev.includes(skillName);
      if (isSelected) {
        return prev.filter(s => s !== skillName);
      }
      if (prev.length < 3) {
        return [...prev, skillName];
      }
      return prev;
    });
    setShowError(false);
  };

  const handleSubmit = () => {
    if (selectedSkills.length === 3) {
      onSkillsSelected(selectedSkills);
    } else {
      setShowError(true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4" data-skill-selector-card>
        {skills.map(skill => {
          const isSelected = selectedSkills.includes(skill.name);
          return (
            <motion.div
              key={skill.id}
              onClick={() => handleSkillClick(skill.name)}
              className={cn(
                'rounded-xl transition-all duration-300',
                isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : 'ring-0'
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <SkillCard skill={skill} />
            </motion.div>
          );
        })}
      </div>
      <div className="flex flex-col items-center gap-4">
        <Button
          onClick={handleSubmit}
          disabled={selectedSkills.length !== 3}
          className="w-full max-w-sm"
        >
          Generate My Learning Path
        </Button>
        <AnimatePresence>
          {showError && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="text-sm text-destructive"
            >
              Please select exactly 3 skills.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
