// src/components/home/PersonalizedJourney.tsx
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { PersonalizedJourneyProgress } from './PersonalizedJourneyProgress';
import { StartWithBasics } from './PersonalizedContent';

interface PersonalizedJourneyProps {
  selectedSkills: string[];
}

const journeySections = [
    { value: 'basics', title: 'Start With Basics', component: StartWithBasics },
    { value: 'demanded', title: 'Most Demanded Right Now' },
    { value: 'tools', title: 'Best Softwares & Tools' },
    { value: 'projects', title: 'Mini Projects / Challenges' },
    { value: 'tournaments', title: 'Tournaments / Competitions' },
    { value: 'tips', title: 'Pro Tips & Shortcuts' },
    { value: 'community', title: 'Community Picks' },
    { value: 'templates', title: 'Quick Templates' },
    { value: 'career', title: 'Career Pathways' },
    { value: 'next', title: 'Next Level Unlocks' },
];

export function PersonalizedJourney({ selectedSkills }: PersonalizedJourneyProps) {
  return (
    <div className="space-y-6">
      <PersonalizedJourneyProgress />
      <Accordion type="single" collapsible className="w-full">
        {journeySections.map(section => (
          <AccordionItem value={section.value} key={section.value}>
            <AccordionTrigger>{section.title}</AccordionTrigger>
            <AccordionContent>
              {section.component ? (
                <section.component selectedSkills={selectedSkills} />
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  Content for this section is coming soon!
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
