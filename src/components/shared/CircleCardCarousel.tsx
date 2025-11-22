
'use client';

import { useRef } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import type { Course } from '@/lib/types';
import Autoplay from 'embla-carousel-autoplay';
import { CircleCourseCard } from '@/components/shared/CircleCourseCard';

interface CircleCardCarouselProps {
    title: string;
    courses: Course[];
}

export function CircleCardCarousel({ title, courses }: CircleCardCarouselProps) {
  const autoplayPlugin = useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true, stopOnMouseEnter: true, direction: 'backward' })
  );

  if (courses.length === 0) {
    return null;
  }

  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h2 className="text-3xl font-headline icon-gradient font-medium">{title}</h2>
      </div>
      <Carousel
        opts={{ align: 'start', loop: true }}
        plugins={[autoplayPlugin.current]}
        className="w-full"
      >
        <CarouselContent>
          {courses.map((course) => (
            <CarouselItem key={course.id} className="basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6">
              <div className="rounded-full bg-gradient-to-b from-[rgba(131,97,255,0.5)] to-[rgba(55,6,235,0.5)] p-px shadow-[0_0_15px_rgba(131,97,255,0.5)] transition-all group-hover:from-[rgba(131,97,255,0.7)] group-hover:to-[rgba(55,6,235,0.7)]">
                <CircleCourseCard course={course} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
