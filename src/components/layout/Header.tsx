'use client';
import { useAuth } from "@/lib/auth";
import { Zap } from "lucide-react";

type HeaderProps = {
  title: string;
};

export function Header({ title }: HeaderProps) {
  const { userProfile } = useAuth();
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-white/10 bg-transparent px-4 backdrop-blur-sm md:px-6">
      <h1 className="text-xl font-headline text-foreground">{title}</h1>
      <div className="ml-auto flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-card px-3 py-1 text-sm font-medium text-accent">
          <Zap className="h-4 w-4" />
          <span>{userProfile?.credits ?? 0}</span>
          <span className="sr-only">Credits</span>
        </div>
      </div>
    </header>
  );
}
