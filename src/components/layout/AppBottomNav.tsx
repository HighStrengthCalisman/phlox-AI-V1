'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Home, Compass, LayoutTemplate, Trophy, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Notes', icon: Home },
  { href: '/explore', label: 'Explore', icon: Compass },
  { href: '/templates', label: 'Templates', icon: LayoutTemplate },
  { href: '/tournaments', label: 'Tournaments', icon: Trophy },
  { href: '/profile', label: 'Profile', icon: User },
];

const GradientIcon = ({ icon: Icon, isActive }: { icon: React.ElementType, isActive: boolean }) => {
  const id = `icon-gradient-${Math.random().toString(36).substring(7)}`;
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={isActive ? "2.5" : "2"}
      stroke={`url(#${id})`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="100%">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="hsl(var(--primary))" />
        </linearGradient>
      </defs>
      <Icon />
    </svg>
  );
};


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
                  <GradientIcon icon={Icon} isActive={isActive} />
                ) : (
                  <Icon
                    className={cn(
                      'h-7 w-7',
                      'text-muted-foreground'
                    )}
                    strokeWidth={2}
                  />
                )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
