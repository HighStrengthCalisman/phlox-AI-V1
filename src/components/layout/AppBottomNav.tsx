'use client';

import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { HomeIcon } from '@/components/icons/HomeIcon';
import { ExploreIcon } from '@/components/icons/ExploreIcon';
import { TemplatesIcon } from '@/components/icons/TemplatesIcon';
import { TournamentsIcon } from '@/components/icons/TournamentsIcon';
import { ProfileIcon } from '@/components/icons/ProfileIcon';


const navItems = [
  { href: '/', label: 'Home', icon: HomeIcon },
  { href: '/explore', label: 'Explore', icon: ExploreIcon },
  { href: '/templates', label: 'Templates', icon: TemplatesIcon },
  { href: '/tournaments', label: 'Tournaments', icon: TournamentsIcon },
  { href: '/profile', label: 'Profile', icon: ProfileIcon },
];

export function AppBottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 h-16 border-t border-primary/20 bg-background/80 backdrop-blur-md md:hidden">
      <div className="grid h-full grid-cols-5">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              className={cn(
                'flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon className="h-7 w-7" isActive={isActive} />
              <span className="sr-only">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
