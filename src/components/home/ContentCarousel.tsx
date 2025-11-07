
// src/components/home/ContentCarousel.tsx
'use client';

import { useMemo, useRef } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { HorizontalCourseCard } from '../shared/HorizontalCourseCard';
import { NoteCarouselCard } from '../notes/NoteCarouselCard';
import { TemplateCard } from '../templates/TemplateCard';
import { TournamentCard } from '../tournaments/TournamentCard';
import { CircleCourseCard } from '../shared/CircleCourseCard';
import { WhyEverybodyIsTalkingAboutVibecoding } from '../notes/WhyEverybodyIsTalkingAboutVibecoding';
import type { Course, Note, Template, Tournament } from '@/lib/types';
import { useAuth } from '@/lib/auth';
import { addPurchasedItem, spendCredits } from '@/lib/firestore';
import { useToast } from '@/hooks/use-toast';

type ItemType = 'course' | 'circle-course' | 'note' | 'template' | 'tournament' | 'mixed';
type ContentItem = Course | Note | Template | Tournament;

interface ContentCarouselProps {
  title: string;
  items: ContentItem[];
  itemType: ItemType;
  selectedSkills: string[];
  autoplayDirection?: 'forward' | 'backward';
}

export function ContentCarousel({
  title,
  items,
  itemType,
  selectedSkills,
  autoplayDirection = 'forward',
}: ContentCarouselProps) {
  const { user, userProfile } = useAuth();
  const { toast } = useToast();

  const autoplayPlugin = useRef(
    Autoplay({
      delay: 2000,
      stopOnInteraction: true,
      stopOnMouseEnter: true,
      direction: autoplayDirection,
    })
  );

  const filteredItems = useMemo(() => {
    if (selectedSkills.length === 0) return items;
    
    // In a real app, you'd have better filtering logic based on categories/tags
    // For this mock, we filter notes by tags and other content types by skill property
    const skillBasedItems = items.filter(item => {
      if ('skill' in item && typeof item.skill === 'string') {
        return selectedSkills.includes(item.skill);
      }
      if ('tags' in item && Array.isArray(item.tags)) {
        return item.tags.some(tag => selectedSkills.includes(tag));
      }
      return false;
    });

    // If a specific category of notes is requested, filter by that
    const category = title.replace(/\s/g, '-').toLowerCase();
    if(itemType === 'note') {
        const categoryNotes = items.filter(item => 'category' in item && item.category === title.toLowerCase().replace(/ /g, '-').replace('&','and'));
        if (categoryNotes.length > 0) return categoryNotes;
    }
    
    // Fallback to skill-based filtering if no category match
    if (skillBasedItems.length > 0) return skillBasedItems;

    // As a last resort, return a slice of the original items to ensure content is always shown
    return items.slice(0, 5);

  }, [items, selectedSkills, itemType, title]);

  const handlePurchase = async (templateId: string, price: number) => {
    if (!user) return;
    const result = await spendCredits(user.uid, price);

    if (result.success) {
      await addPurchasedItem(user.uid, templateId, 'template');
      toast({
        title: 'Purchase Successful!',
        description: 'Template has been added to your collection.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Purchase Failed',
        description: result.message,
      });
    }
  };

  const renderItem = (item: ContentItem) => {
    let currentItemType = itemType;
    if (itemType === 'mixed') {
        if('type' in item && item.type === 'horizontal') currentItemType = 'course';
        if('tags' in item) currentItemType = 'note';
    }


    switch (currentItemType) {
      case 'course':
        return <HorizontalCourseCard course={item as Course} />;
      case 'circle-course':
        return (
            <div className="rounded-full bg-gradient-to-b from-[rgba(131,97,255,0.5)] to-[rgba(55,6,235,0.5)] p-px shadow-[0_0_15px_rgba(131,97,255,0.5)] transition-all group-hover:from-[rgba(131,97,255,0.7)] group-hover:to-[rgba(55,6,235,0.7)]">
                <CircleCourseCard course={item as Course} />
            </div>
        );
      case 'note':
        if(item.id === 'note-vibecoding') return <WhyEverybodyIsTalkingAboutVibecoding note={item as Note} />;
        return <NoteCarouselCard note={item as Note} />;
      case 'template':
        return (
          <TemplateCard
            template={item as Template}
            isPurchased={
              userProfile?.purchasedTemplates?.includes(item.id) ?? false
            }
            onPurchase={handlePurchase}
          />
        );
      case 'tournament':
        return <TournamentCard tournament={item as Tournament} />;
      default:
        return null;
    }
  };
  
  const basisClasses = {
      'course': 'basis-full sm:basis-1/2 md:basis-1/2 lg:basis-1/3 xl:basis-1/3',
      'note': 'basis-[90%] md:basis-1/2 lg:basis-1/3',
      'template': 'basis-full sm:basis-1/2 md:basis-1/2 lg:basis-1/3 xl:basis-1/4',
      'tournament': 'basis-full sm:basis-1/2 md:basis-1/2 lg:basis-1/3 xl:basis-1/3',
      'circle-course': 'basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6',
      'mixed': 'basis-full sm:basis-1/2 md:basis-1/2 lg:basis-1/3 xl:basis-1/3',
  }

  if (filteredItems.length === 0) {
    return (
        <section>
            <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">{title}</h2>
            <div className="flex items-center justify-center h-40 rounded-lg bg-secondary/50">
                <p className="text-muted-foreground">No items match your selected skills in this category.</p>
            </div>
        </section>
    );
  }

  return (
    <section>
      <h2 className="text-3xl font-headline icon-gradient mb-4 font-medium">{title}</h2>
      <Carousel
        opts={{ align: 'start', loop: true }}
        plugins={[autoplayPlugin.current]}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {filteredItems.map(item => (
            <CarouselItem key={item.id} className={`pl-4 ${basisClasses[itemType === 'mixed' ? 'mixed' : itemType]}`}>
              {renderItem(item)}
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}