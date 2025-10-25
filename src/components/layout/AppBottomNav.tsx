'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Home, Compass, LayoutTemplate, Trophy, User, Bookmark } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/explore', label: 'Explore', icon: Compass },
  { href: '/templates', label: 'Templates', icon: LayoutTemplate },
  { href: '/saved', label: 'Saved', icon: Bookmark },
  { href: '/profile', label: 'Profile', icon: User },
];

export function AppBottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-transparent backdrop-blur-sm">
      <div className="mx-auto grid h-16 max-w-md grid-cols-5 items-center px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              className="flex flex-col items-center justify-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <item.icon
                className={cn(
                  'h-6 w-6',
                  isActive ? 'icon-gradient' : ''
                )}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={cn('truncate', isActive && 'font-bold text-foreground')}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
