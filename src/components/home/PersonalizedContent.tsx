// src/components/home/PersonalizedContent.tsx
'use client';

import { useEffect, useState } from 'react';
import {
  personalizedLearningPathSuggestions,
  PersonalizedLearningPathSuggestionsOutput,
} from '@/ai/flows/personalized-learning-path-suggestions';
import { getSkillBasedContent, SkillBasedContentOutput } from '@/ai/flows/skill-based-content-retrieval';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { motion } from 'framer-motion';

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

  if (loading) {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-2/3" />
                </CardHeader>
                <CardContent className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                </CardContent>
            </Card>
        </div>
    );
  }

  if (!learningPath || !curatedContent) {
    return null;
  }

  return (
    <motion.div 
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Your Learning Path</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-decimal list-inside space-y-2">
            {learningPath.suggestions.map((suggestion, index) => (
              <li key={index}>{suggestion.replace(/^\d+\.\s/, '')}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
       <Card>
        <CardHeader>
          <CardTitle>Curated Content for You</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{curatedContent.curatedContent}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
