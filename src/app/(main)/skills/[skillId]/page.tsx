import { notFound } from 'next/navigation';
import { skills, courses } from '@/lib/data';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { HorizontalCourseCard } from '@/components/shared/HorizontalCourseCard';
import React from 'react';

export default function SkillPage({ params }: { params: { skillId: string } }) {
  const resolvedParams = React.use(Promise.resolve(params));
  const skill = skills.find(s => s.id === resolvedParams.skillId);

  if (!skill) {
    notFound();
  }

  const skillCourses = courses.filter(c => c.skill === skill.name);
  const introCourses = skillCourses.slice(0, 4);
  const advancedCourses = skillCourses.slice(4, 8);

  // @ts-ignore
  const heroImage = placeholderImages.skills[skill.id];

  return (
    <div className="space-y-12">
      <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-xl">
        <Image
          src={heroImage.url}
          alt={skill.name}
          fill
          className="object-cover"
          data-ai-hint={heroImage.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <h1 className="text-4xl font-bold md:text-5xl font-headline text-white">{skill.name}</h1>
          <p className="mt-2 max-w-lg text-muted-foreground">{skill.description}</p>
        </div>
      </div>

      {introCourses.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-headline">Introduction to {skill.name}</h2>
          <Carousel opts={{ align: 'start' }} className="w-full">
            <CarouselContent>
              {introCourses.map((course) => (
                <CarouselItem key={course.id} className="basis-full md:basis-1/2 lg:basis-1/3">
                  <HorizontalCourseCard course={course} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </section>
      )}

      {advancedCourses.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-headline">Advanced Techniques</h2>
          <Carousel opts={{ align: 'start' }} className="w-full">
            <CarouselContent>
              {advancedCourses.map((course) => (
                <CarouselItem key={course.id} className="basis-full md:basis-1/2 lg-basis-1/3">
                  <HorizontalCourseCard course={course} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </section>
      )}

      {skillCourses.length === 0 && (
        <div className="text-center py-16">
          <h3 className="text-xl font-semibold">Coming Soon!</h3>
          <p className="text-muted-foreground mt-2">Courses for {skill.name} are being developed. Check back later!</p>
        </div>
      )}
    </div>
  );
}
