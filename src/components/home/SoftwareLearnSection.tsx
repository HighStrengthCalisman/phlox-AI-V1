
'use client';

import { useState, useRef } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { courses } from '@/lib/data';
import Autoplay from 'embla-carousel-autoplay';
import { CircleCourseCard } from '@/components/shared/CircleCourseCard';
import { PillButton } from './PillButton';
import { LayoutGrid } from 'lucide-react';

type SoftwareFilterType = 'all' | 'ML' | 'Data' | 'NLP' | 'CV';

export function SoftwareLearnSection() {
  const [activeSoftwareFilter, setActiveSoftwareFilter] = useState<SoftwareFilterType>('all');
  const softwareAutoplayPlugin = useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true, stopOnMouseEnter: true, direction: 'backward' })
  );

  const allSoftwareCourses = courses.filter(c => c.type === 'circle');
  const softwareCourses = allSoftwareCourses.filter(course => {
    if (activeSoftwareFilter === 'all') return true;
    if (activeSoftwareFilter === 'ML') return course.skill === 'Machine Learning';
    if (activeSoftwareFilter === 'Data') return course.skill === 'Data Science';
    if (activeSoftwareFilter === 'NLP') return course.skill === 'Natural Language Processing';
    if (activeSoftwareFilter === 'CV') return course.skill === 'Computer Vision';
    return false;
  });

  const handleFilterClick = (filter: SoftwareFilterType) => {
    setActiveSoftwareFilter(filter);
  };

  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h2 className="text-3xl font-headline icon-gradient font-medium">A.I software to learn in 2025</h2>
        <div className="flex gap-2 flex-wrap">
          <PillButton filter="all" label="All" action={() => handleFilterClick('all')} active={activeSoftwareFilter === 'all'} icon={LayoutGrid} />
          <PillButton filter="ML" label="ML" action={() => handleFilterClick('ML')} active={activeSoftwareFilter === 'ML'} icon={LayoutGrid} />
          <PillButton filter="Data" label="Data" action={() => handleFilterClick('Data')} active={activeSoftwareFilter === 'Data'} icon={LayoutGrid} />
          <PillButton filter="NLP" label="NLP" action={() => handleFilterClick('NLP')} active={activeSoftwareFilter === 'NLP'} icon={LayoutGrid} />
          <PillButton filter="CV" label="CV" action={() => handleFilterClick('CV')} active={activeSoftwareFilter === 'CV'} icon={LayoutGrid} />
        </div>
      </div>
      <Carousel
        opts={{ align: 'start', loop: true }}
        plugins={[softwareAutoplayPlugin.current]}
        className="w-full"
      >
        <CarouselContent>
          {softwareCourses.map((course) => (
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
