// src/components/home/PersonalizedJourneyProgress.tsx
'use client';

import { useState, useEffect } from 'react';
import { Progress } from '@/components/ui/progress';

export function PersonalizedJourneyProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate progress for demonstration
    const timer = setTimeout(() => setProgress(10), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm font-medium">
        <span className='text-muted-foreground'>Your Progress</span>
        <span className='text-primary'>{progress}%</span>
      </div>
      <Progress value={progress} className="h-2" />
    </div>
  );
}
