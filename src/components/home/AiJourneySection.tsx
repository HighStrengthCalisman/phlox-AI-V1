'use client';

import { useState, useEffect } from 'react';
import { personalizedLearningPathSuggestions } from '@/ai/flows/personalized-learning-path-suggestions';
import { getSkillBasedContent } from '@/ai/flows/skill-based-content-retrieval';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Lightbulb, BookOpen } from 'lucide-react';

interface AiJourneySectionProps {
  skills: string[];
}

export function AiJourneySection({ skills }: AiJourneySectionProps) {
  const [learningPaths, setLearningPaths] = useState<string[]>([]);
  const [curatedContent, setCuratedContent] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAiContent = async () => {
      if (skills.length === 0) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const [pathsResult, contentResult] = await Promise.all([
          personalizedLearningPathSuggestions({ selectedSkills: skills }),
          getSkillBasedContent({ selectedSkills: skills }),
        ]);
        setLearningPaths(pathsResult.suggestions);
        setCuratedContent(contentResult.curatedContent);
      } catch (error) {
        console.error('Failed to fetch AI content:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAiContent();
  }, [skills]);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Lightbulb className="h-6 w-6 text-accent" />
            Your AI Learning Path
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-5/6" />
            </div>
          ) : (
            <ul className="list-inside list-decimal space-y-2">
              {learningPaths.map((path, index) => (
                <li key={index}>{path}</li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-accent" />
            Curated For You
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : (
            <p className="text-muted-foreground">{curatedContent}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
