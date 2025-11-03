'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { skills } from '@/lib/data';
import { updateUserSkills } from '@/lib/firestore';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Info, CheckCircle } from 'lucide-react';
import { SkillCard } from '../explore/SkillCard';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface SkillSelectorProps {
  onSkillsUpdated: (skills: string[]) => void;
}

export function SkillSelector({ onSkillsUpdated }: SkillSelectorProps) {
  const { user, userProfile } = useAuth();
  const { toast } = useToast();
  const [selectedSkills, setSelectedSkills] = useState<string[]>(userProfile?.selectedSkills || []);
  const [loading, setLoading] = useState(false);

  const handleSkillClick = (skillName: string) => {
    setSelectedSkills(prev => {
      if (prev.includes(skillName)) {
        return prev.filter(s => s !== skillName);
      }
      if (prev.length < 3) {
        return [...prev, skillName];
      }
      return prev;
    });
  };

  const handleSaveChanges = async () => {
    if (!user || selectedSkills.length !== 3) return;
    setLoading(true);
    try {
      await updateUserSkills(user.uid, selectedSkills);
      onSkillsUpdated(selectedSkills);
      toast({
        title: 'Success!',
        description: 'Your AI journey has been personalized.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update skills.',
      });
    } finally {
      setLoading(false);
    }
  };

  const canSave = useMemo(() => selectedSkills.length === 3, [selectedSkills]);

  return (
    <Card className="border-primary/20 shadow-lg shadow-primary/10">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-2xl">
          <Sparkles className="h-6 w-6 text-accent" />
          Your Personalized Journey
        </CardTitle>
        <CardDescription>
          Select exactly 3 skills you want to master. This will personalize your learning path and content recommendations.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {skills.map(skill => {
            const isSelected = selectedSkills.includes(skill.name);
            return (
                <motion.div
                    key={skill.id}
                    onClick={() => handleSkillClick(skill.name)}
                    className="relative"
                    whileTap={{ scale: 0.95 }}
                >
                    <div data-skill-selector-card>
                        <SkillCard skill={skill} />
                    </div>
                    {isSelected && (
                        <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/60">
                            <CheckCircle className="h-8 w-8 text-white" />
                        </div>
                    )}
                </motion.div>
            )
          })}
        </div>
        <div className="mt-6 space-y-4">
          {!canSave && (
              <div className="flex items-center gap-2 text-sm text-amber-400 p-2 bg-amber-400/10 rounded-md">
                <Info className="h-4 w-4" />
                <p>Please select exactly 3 skills. You have selected {selectedSkills.length}.</p>
              </div>
          )}
          <Button onClick={handleSaveChanges} disabled={loading || !canSave} className="w-full">
            {loading ? 'Saving...' : 'Start My Journey'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
