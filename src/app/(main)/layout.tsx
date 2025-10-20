'use client';

import React, { useMemo } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { Header } from '@/components/layout/Header';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { AppBottomNav } from '@/components/layout/AppBottomNav';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const router = useRouter();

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
    return 'Aifluence';
  }, [pathname]);

  React.useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <div className="hidden md:block">
          <AppSidebar />
        </div>
        <div className="flex flex-1 flex-col">
          <Header title={title} />
          <main className="flex-1 overflow-y-auto p-4 pb-24 md:p-6 md:pb-8 lg:p-8">
            {children}
          </main>
        </div>
        <div className="md:hidden">
          <AppBottomNav />
        </div>
      </div>
    </SidebarProvider>
  );
}
