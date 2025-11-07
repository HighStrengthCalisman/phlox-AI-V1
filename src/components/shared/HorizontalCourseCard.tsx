
'use client';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Course, Note } from '@/lib/types';
import placeholderImages from '@/lib/placeholder-images.json';
import { ArrowRight, Heart } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface HorizontalCourseCardProps {
  course: Course | Note;
}

export function HorizontalCourseCard({ course }: HorizontalCourseCardProps) {
  // Type guard to check if it's a course or a note
  const isCourse = 'skill' in course;
  // @ts-ignore
  const image = isCourse ? placeholderImages.courses[course.id] : placeholderImages.notes[course.id];
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="group relative rounded-3xl bg-gradient-to-b from-[rgba(131,97,255,0.5)] to-[rgba(55,6,235,0.5)] p-px shadow-[0_0_15px_rgba(131,97,255,0.5)]">
      <Card className="bg-black !border-none !shadow-none rounded-3xl">
        <div className="relative">
          <Image
            src={image?.url || "https://picsum.photos/seed/placeholder/600/400"}
            alt={course.title}
            width={300}
            height={170}
            className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105 rounded-t-3xl"
            data-ai-hint={image?.hint || "abstract"}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent rounded-t-3xl" />
           {course.badge && <Badge variant="secondary" className="absolute top-3 left-3 bg-accent/20 text-accent border-accent/30 text-xs">{course.badge}</Badge>}
        </div>
        <CardContent className="px-6 pt-6 pb-4 text-white space-y-4">
          <h3 className="text-xl font-bold font-headline h-14">{course.title}</h3>
           <div className="flex items-center gap-4 pt-4">
              <Button 
                  variant="outline" 
                  size="icon" 
                  className={cn(
                      "rounded-lg border-primary/50 text-primary bg-primary/10 hover:bg-primary/20",
                      isLiked && "bg-primary/20 text-primary fill-primary"
                  )}
                  onClick={(e) => {
                      e.stopPropagation();
                      setIsLiked(!isLiked)
                  }}
              >
                  <Heart className="h-5 w-5" />
              </Button>
              <Button className="w-full rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-base font-semibold">
                  {isCourse ? 'Explore' : 'Read'}
                  <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
