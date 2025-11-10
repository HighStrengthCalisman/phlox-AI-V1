
'use client';

import { motion } from 'framer-motion';
import { SkillSection } from '@/components/home/SkillSection';
import { HomePageHeader } from '@/components/home/HomePageHeader';
import { SearchButton } from '@/components/home/SearchButton';
import { QuickStartSection } from '@/components/home/QuickStartSection';
import { SoftwareLearnSection } from '@/components/home/SoftwareLearnSection';
import { useAuth } from '@/lib/auth';

export default function HomePage() {
  const { loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <HomePageHeader />
      <motion.div className="relative pt-4">
        <SearchButton />
      </motion.div>
      <QuickStartSection />
      <SoftwareLearnSection />
      <SkillSection />
    </div>
  );
}
