'use client';

import React, { useMemo } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { AppBottomNav } from '@/components/layout/AppBottomNav';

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

  const variants = {
    hidden: { opacity: 0, x: 200, y: 0 },
    enter: { opacity: 1, x: 0, y: 0 },
    exit: { opacity: 0, x: 0, y: -100 },
  };

  return (
      <div className="flex min-h-screen w-full flex-col bg-transparent">
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 pb-24">
            <AnimatePresence
              mode="wait"
              initial={false}
              onExitComplete={() => window.scrollTo(0, 0)}
            >
              <motion.div
                key={pathname}
                variants={variants}
                initial="hidden"
                animate="enter"
                exit="exit"
                transition={{ type: 'linear', duration: 0.2 }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
        </main>
        <AppBottomNav />
      </div>
  );
}
