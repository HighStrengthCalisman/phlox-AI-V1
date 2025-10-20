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
      <Card className="rounded-full border-2 border-transparent group-hover:border-primary transition-all">
        <CardContent className="p-1">
          <Image
            src={image.url}
            alt={course.title}
            width={100}
            height={100}
            className="rounded-full object-cover aspect-square transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={image.hint}
          />
        </CardContent>
      </Card>
      <h4 className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">{course.title}</h4>
    </div>
  );
}
