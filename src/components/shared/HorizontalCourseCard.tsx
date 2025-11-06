'use client';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Course } from '@/lib/types';
import placeholderImages from '@/lib/placeholder-images.json';
import { ArrowRight } from 'lucide-react';

interface HorizontalCourseCardProps {
  course: Course;
}

export function HorizontalCourseCard({ course }: HorizontalCourseCardProps) {
  // @ts-ignore
  const image = placeholderImages.courses[course.id];

  return (
    <div className="group relative rounded-2xl bg-gradient-to-b from-[rgba(131,97,255,0.5)] to-[rgba(55,6,235,0.5)] p-px shadow-[0_0_15px_rgba(131,97,255,0.5)]">
      <Card className="bg-black !border-none !shadow-none">
        <div className="relative">
          <Image
            src={image.url}
            alt={course.title}
            width={300}
            height={170}
            className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105 rounded-t-lg"
            data-ai-hint={image.hint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent rounded-t-lg" />
        </div>
        <CardContent className="p-3 text-white">
          {course.badge && <Badge variant="secondary" className="mb-1 bg-accent/20 text-accent border-accent/30 text-xs">{course.badge}</Badge>}
          <h3 className="text-base font-bold font-headline">{course.title}</h3>
          <Button size="sm" variant="ghost" className="mt-1 h-auto p-0 text-accent hover:text-accent text-sm">
            Explore
            <ArrowRight className="ml-1 h-3 w-3" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
