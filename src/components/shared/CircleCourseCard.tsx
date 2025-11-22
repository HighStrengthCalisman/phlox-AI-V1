
'use client';
import Image from 'next/image';
import type { Course } from '@/lib/types';
import placeholderImages from '@/lib/placeholder-images.json';
import { Card, CardContent } from '@/components/ui/card';

interface CircleCourseCardProps {
  course: Course;
}

export function CircleCourseCard({ course }: CircleCourseCardProps) {
  // @ts-ignore
  const image = placeholderImages.courses[course.id];

  return (
    <div className="group flex flex-col items-center gap-2 text-center">
      <div className="rounded-full bg-gradient-to-b from-[rgba(131,97,255,0.5)] to-[rgba(55,6,235,0.5)] p-px shadow-[0_0_15px_rgba(131,97,255,0.5)] transition-all group-hover:from-[rgba(131,97,255,0.7)] group-hover:to-[rgba(55,6,235,0.7)]">
        <Card className="rounded-full !border-none !shadow-none bg-card">
          <CardContent className="p-1">
            <Image
              src={image?.url || "https://picsum.photos/seed/placeholder/200/200"}
              alt={course.title}
              width={100}
              height={100}
              className="rounded-full object-cover aspect-square transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={image?.hint || "abstract tech"}
            />
          </CardContent>
        </Card>
      </div>
      <h4 className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">{course.title}</h4>
    </div>
  );
}
