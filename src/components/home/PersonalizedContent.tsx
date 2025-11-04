// src/components/home/PersonalizedContent.tsx
'use client';

import { useEffect, useState } from 'react';
import {
  personalizedLearningPathSuggestions,
  PersonalizedLearningPathSuggestionsOutput,
} from '@/ai/flows/personalized-learning-path-suggestions';
import { getSkillBasedContent, SkillBasedContentOutput } from '@/ai/flows/skill-based-content-retrieval';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

interface PersonalizedContentProps {
  selectedSkills: string[];
}

export function PersonalizedContent({ selectedSkills }: PersonalizedContentProps) {
  const [learningPath, setLearningPath] = useState<PersonalizedLearningPathSuggestionsOutput | null>(null);
  const [curatedContent, setCuratedContent] = useState<SkillBasedContentOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (selectedSkills.length > 0) {
      setLoading(true);
      const fetchContent = async () => {
        try {
          const [path, content] = await Promise.all([
            personalizedLearningPathSuggestions({ selectedSkills }),
            getSkillBasedContent({ selectedSkills }),
          ]);
          setLearningPath(path);
          setCuratedContent(content);
        } catch (error) {
          console.error('Error fetching personalized content:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchContent();
    }
  }, [selectedSkills]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Your Selected Skills</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {selectedSkills.map(skill => (
              <Badge key={skill} variant="secondary">{skill}</Badge>
            ))}
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Suggested Learning Path</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ) : (
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                {learningPath?.suggestions.map((suggestion, index) => (
                  <li key={index}>{suggestion.replace(/^\d+\.\s/, '')}</li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Curated Content For You</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
               <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">{curatedContent?.curatedContent}</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
