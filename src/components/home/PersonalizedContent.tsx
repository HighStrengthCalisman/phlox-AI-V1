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
        </div>
    );
  }

  if (!learningPath || !curatedContent) {
    return null;
  }

  return (
    <div className="space-y-6">
    </div>
  );
}
