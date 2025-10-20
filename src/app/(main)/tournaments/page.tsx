'use client';

import { TournamentCard } from '@/components/tournaments/TournamentCard';
import { useAuth } from '@/lib/auth';
import { tournaments } from '@/lib/data';
import { useMemo } from 'react';

export default function TournamentsPage() {
  const { userProfile } = useAuth();

  const filteredTournaments = useMemo(() => {
    if (!userProfile || !userProfile.selectedSkills || userProfile.selectedSkills.length === 0) {
      return tournaments; // Show all if no skills are selected
    }
    return tournaments.filter(t => userProfile.selectedSkills.includes(t.skill));
  }, [userProfile]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">AI Tournaments</h1>
        <p className="mt-2 text-muted-foreground">
          Test your skills and compete for prizes. Tournaments are filtered based on your selected skills.
        </p>
      </div>

      {filteredTournaments.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-24 text-center">
            <h2 className="text-xl font-headline">No Tournaments Match Your Skills</h2>
            <p className="mt-2 max-w-md text-muted-foreground">
                Try selecting more skills on your homepage to see available tournaments.
            </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTournaments.map(tournament => (
            <TournamentCard key={tournament.id} tournament={tournament} />
          ))}
        </div>
      )}
    </div>
  );
}
