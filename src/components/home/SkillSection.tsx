// src/components/home/SkillSection.tsx
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { updateUserSkills } from '@/lib/firestore';
import { SkillSelector } from '@/components/home/SkillSelector';
import { SkillSectionHeader } from './SkillSectionHeader';
import { ContentCarousel } from './ContentCarousel';
import { courses, notes, templates, tournaments } from '@/lib/data';
import { AnimatePresence, motion } from 'framer-motion';

export function SkillSection() {
  const { user, userProfile } = useAuth();
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [journeyStarted, setJourneyStarted] = useState(false);

  useEffect(() => {
    if (userProfile?.selectedSkills && userProfile.selectedSkills.length > 0) {
      setSelectedSkills(userProfile.selectedSkills);
      setJourneyStarted(true);
    }
  }, [userProfile?.selectedSkills]);

  const handleSkillsSelected = async (skills: string[]) => {
    if (user) {
      await updateUserSkills(user.uid, skills);
    }
    setSelectedSkills(skills);
    setJourneyStarted(true);
  };

  const handleEditSkills = () => {
    setJourneyStarted(false);
  };

  const journeySections = [
    { title: 'Start With Basics', items: [...courses.filter(c => c.category === 'basics'), ...notes.filter(n => n.category === 'basics')], type: 'mixed' },
    { title: 'Most Demanded Right Now', items: courses.filter(c => c.category === 'demanded'), type: 'course' },
    { title: 'Best Softwares & Tools', items: courses.filter(c => c.category === 'tools'), type: 'circle-course' },
    { title: 'Mini Projects / Challenges', items: courses.filter(c => c.category === 'projects'), type: 'course' },
    { title: 'Tournaments / Competitions', items: tournaments, type: 'tournament' },
    { title: 'Pro Tips & Shortcuts', items: notes.filter(n => n.category === 'pro-tips'), type: 'note' },
    { title: 'Community Picks', items: notes.filter(n => n.category === 'community'), type: 'note' },
    { title: 'Quick Templates', items: templates, type: 'template' },
    { title: 'Career Pathways', items: courses.filter(c => c.category === 'career'), type: 'course' },
    { title: 'Next Level Unlocks', items: courses.filter(c => c.category === 'next'), type: 'course' },
  ];

  return (
    <section className="space-y-6">
      <AnimatePresence mode="wait">
        {journeyStarted && userProfile ? (
          <motion.div
            key="journey"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <SkillSectionHeader
              userProfile={userProfile}
              selectedSkills={selectedSkills}
              onEdit={handleEditSkills}
            />
            <div className="space-y-10">
              {journeySections.map(section => (
                <ContentCarousel
                  key={section.title}
                  title={section.title}
                  items={section.items}
                  itemType={section.type as any}
                  selectedSkills={selectedSkills}
                />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="selector"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="space-y-2">
                <h2 className="text-2xl font-headline icon-gradient">Your personalized journey</h2>
                <p className="text-muted-foreground">
                choose any 3 skills at a time that you want to learn
                </p>
            </div>
            <SkillSelector
              initialSkills={selectedSkills}
              onSkillsSelected={handleSkillsSelected}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
