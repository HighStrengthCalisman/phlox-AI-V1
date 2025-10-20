'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ALL_SKILLS } from '@/lib/types';
import { updateUserSkills } from '@/lib/firestore';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Info } from 'lucide-react';

interface SkillSelectorProps {
  onSkillsUpdated: (skills: string[]) => void;
}

export function SkillSelector({ onSkillsUpdated }: SkillSelectorProps) {
  const { user, userProfile } = useAuth();
  const { toast } = useToast();
  const [selectedSkills, setSelectedSkills] = useState<string[]>(userProfile?.selectedSkills || []);
  const [loading, setLoading] = useState(false);

  const handleSkillChange = (skill: string, checked: boolean) => {
    setSelectedSkills(prev =>
      checked ? [...prev, skill] : prev.filter(s => s !== skill)
    );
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
        <CardTitle className="font-headline flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-accent" />
          Craft Your AI Journey
        </CardTitle>
        <CardDescription>
          Select exactly 3 skills you want to master. This will personalize your learning path and content recommendations.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {ALL_SKILLS.map(skill => (
            <div key={skill} className="flex items-center space-x-2 rounded-md border p-3 has-[:checked]:bg-secondary has-[:checked]:border-primary transition-colors">
              <Checkbox
                id={skill}
                checked={selectedSkills.includes(skill)}
                onCheckedChange={(checked) => handleSkillChange(skill, !!checked)}
              />
              <Label htmlFor={skill} className="w-full cursor-pointer text-sm font-medium">
                {skill}
              </Label>
            </div>
          ))}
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
