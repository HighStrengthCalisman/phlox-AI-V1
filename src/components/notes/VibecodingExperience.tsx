'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { ThreeScene } from '@/components/notes/ThreeScene';
import { Progress } from '@/components/ui/progress';
import { useEffect, useState } from 'react';

const slideContent = [
    {
        title: 'Welcome to Vibecoding',
        description: 'An immersive learning experience designed to fuse code with creativity. Get ready to explore AI concepts in a whole new dimension.',
        type: 'intro',
    },
    {
        title: 'The Core Concept',
        description: 'At the heart of modern AI is the neural network, a structure inspired by the human brain. It consists of interconnected nodes or "neurons" in layered structures.',
        type: '3d',
    },
    {
        title: 'Practical Application',
        description: 'Let\'s write some code. The simplest neural network can be represented with just a few lines of Python using a library like TensorFlow or PyTorch. This is the foundation of deep learning.',
        type: 'code',
    },
    {
        title: 'Beyond the Basics',
        description: 'From here, you can explore complex architectures like Convolutional Neural Networks (CNNs) for images or Recurrent Neural Networks (RNNs) for sequential data. The possibilities are endless.',
        type: 'outro',
    }
];

export function VibecodingExperience() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!api) return;
    
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  useEffect(() => {
    setProgress((current / count) * 100);
  }, [current, count]);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center">
      <Carousel
        setApi={setApi}
        opts={{
          align: 'start',
        }}
        className="w-full max-w-4xl"
      >
        <CarouselContent>
          {slideContent.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card className="aspect-video">
                  <CardContent className="flex h-full items-center justify-center p-6">
                    {slide.type === '3d' ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center h-full w-full">
                            <div className="h-full w-full min-h-[200px]"><ThreeScene /></div>
                            <div className="space-y-4 text-center md:text-left">
                                <h2 className="text-3xl font-headline text-accent">{slide.title}</h2>
                                <p className="text-muted-foreground">{slide.description}</p>
                            </div>
                        </div>
                    ) : (
                        <div className="max-w-xl text-center space-y-4">
                            <h2 className="text-4xl font-headline text-accent">{slide.title}</h2>
                            <p className="text-lg text-muted-foreground">{slide.description}</p>
                        </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <div className="w-full max-w-4xl mt-4 px-1">
        <Progress value={progress} className="w-full h-2" />
        <p className="text-center text-sm text-muted-foreground mt-2">
            Slide {current} of {count}
        </p>
      </div>
    </div>
  );
}
