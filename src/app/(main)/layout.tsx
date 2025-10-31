'use client';

import React, { useMemo } from 'react';
import { usePathname } from 'next/navigation';
import { AppBottomNav } from '@/components/layout/AppBottomNav';
import { AnimatePresence, motion } from 'framer-motion';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const title = useMemo(() => {
    if (pathname === '/') return 'Home';
    if (pathname.startsWith('/explore')) return 'Explore';
    if (pathname.startsWith('/skills')) return 'Skills';
    if (pathname.startsWith('/courses')) return 'Courses';
    if (pathname.startsWith('/assignments')) return 'Assignments';
    if (pathname.startsWith('/saved')) return 'Saved Items';
    if (pathname.startsWith('/templates')) return 'Templates';
    if (pathname.startsWith('/tournaments')) return 'Tournaments';
    if (pathname.startsWith('/profile')) return 'Profile';
    if (pathname.startsWith('/notes')) return 'Notes';
    if (pathname.startsWith('/search')) return 'Search';
    return 'Aifluence';
  }, [pathname]);

  return (
      <div className="flex min-h-screen w-full flex-col bg-transparent">
        <main className="flex-1 overflow-y-auto p-4 pb-24 md:p-6 md:pb-8 lg:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
        </main>
        <AppBottomNav />
      </div>
  );
}
