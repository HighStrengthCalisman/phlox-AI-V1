

'use client';

import { HeroSection } from '@/components/skills/vibecoding/HeroSection';
import { IntroductionSection } from '@/components/skills/vibecoding/IntroductionSection';
import { AdvancedTechniquesSection } from '@/components/skills/vibecoding/AdvancedTechniquesSection';
import { ToolsAndPlatformsSection } from '@/components/skills/vibecoding/ToolsAndPlatformsSection';
import { ProjectBasedLearningSection } from '@/components/skills/vibecoding/ProjectBasedLearningSection';
import { CommunityCreationsSection } from '@/components/skills/vibecoding/CommunityCreationsSection';
import { CareerPathsSection } from '@/components/skills/vibecoding/CareerPathsSection';


export default function VibecodingPage() {
  
  return (
    <div className="space-y-12">
      <HeroSection />
      <IntroductionSection />
      <AdvancedTechniquesSection />
      <ToolsAndPlatformsSection />
      <ProjectBasedLearningSection />
      <CommunityCreationsSection />
      <CareerPathsSection />
    </div>
  );
}
