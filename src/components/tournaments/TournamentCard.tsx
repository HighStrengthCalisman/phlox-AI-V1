import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Tournament } from '@/lib/types';
import { Trophy, Calendar, Users } from 'lucide-react';

interface TournamentCardProps {
  tournament: Tournament;
}

export function TournamentCard({ tournament }: TournamentCardProps) {
  return (
    <div className="rounded-2xl bg-gradient-to-b from-[rgba(131,97,255,0.5)] to-[rgba(55,6,235,0.5)] p-px shadow-[0_0_15px_rgba(131,97,255,0.5)]">
      <Card className="flex flex-col overflow-hidden transition-all !border-none !shadow-none bg-card">
        <CardHeader className="relative p-0">
          <Image
            src={tournament.imageUrl}
            alt={tournament.name}
            width={600}
            height={400}
            className="aspect-video w-full object-cover"
            data-ai-hint={tournament.imageHint}
          />
          <Badge variant="secondary" className="absolute right-3 top-3">
            {tournament.skill}
          </Badge>
        </CardHeader>
        <CardContent className="flex-1 p-6">
          <CardTitle className="font-headline">{tournament.name}</CardTitle>
          <CardDescription className="mt-2 text-sm">{tournament.description}</CardDescription>
          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              <span>Ends July 30, 2025</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="h-4 w-4" />
              <span>{Math.floor(tournament.prize / 5)}+ participants</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-6 pt-0">
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-accent">
              <Trophy className="h-5 w-5" />
              <span>${tournament.prize.toLocaleString()} Prize</span>
            </div>
            <Button variant="secondary">Join Now</Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}