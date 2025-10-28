'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Home, Compass, LayoutTemplate, Trophy, User, FilePlus } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/notes', label: 'Notes', icon: FilePlus },
  { href: '/explore', label: 'Explore', icon: Compass },
  { href: '/templates', label: 'Templates', icon: LayoutTemplate },
  { href: '/tournaments', label: 'Tournaments', icon: Trophy },
  { href: '/profile', label: 'Profile', icon: User },
];

export function AppBottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-black">
      <div className="mx-auto grid h-16 max-w-md grid-cols-5 items-center px-2">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href) && (item.href !== '/' || pathname === '/');
          const Icon = item.icon;
          return (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              className="flex flex-col items-center justify-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {isActive ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6">
                  <defs>
                    <linearGradient id="nav-icon-gradient" x1="12" y1="0" x2="12" y2="24" gradientUnits="userSpaceOnUse">
                      <stop stopColor="white"/>
                      <stop offset="1" stopColor="#4F46E5"/>
                    </linearGradient>
                  </defs>
                  <g style={{'mask': 'url(#icon-mask)'}}>
                    <rect width="24" height="24" fill="url(#nav-icon-gradient)"/>
                  </g>
                  <mask id="icon-mask">
                    <Icon color="white" strokeWidth={2.5}/>
                  </mask>
                </svg>
              ) : (
                <item.icon
                  className='h-6 w-6 text-muted-foreground'
                  strokeWidth={2}
                />
              )}
              <span className={cn('truncate', isActive && 'font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-primary')}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
