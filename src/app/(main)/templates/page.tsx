'use client';

import { TemplateCard } from '@/components/templates/TemplateCard';
import { useAuth } from '@/lib/auth';
import { templates, skills } from '@/lib/data';
import { addPurchasedItem, spendCredits } from '@/lib/firestore';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { useMemo } from 'react';

export default function TemplatesPage() {
  const { user, userProfile } = useAuth();
  const { toast } = useToast();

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
  
  const templatesBySkill = useMemo(() => {
    const grouped: { [key: string]: typeof templates } = {};
    const skillNames = skills.map(s => s.name);

    for (const skillName of skillNames) {
        grouped[skillName] = [];
    }
    
    templates.forEach(template => {
        // This is a mock grouping. In a real app, templates would have a skill property.
        const skillIndex = template.id.charCodeAt(template.id.length - 1) % skillNames.length;
        const skillName = skillNames[skillIndex];
        if (grouped[skillName]) {
            grouped[skillName].push(template);
        }
    });

    return Object.entries(grouped).filter(([, templates]) => templates.length > 0);
  }, []);

  return (
    <div className="space-y-12">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-4xl font-bold font-headline">Templates Marketplace</h1>
          <p className="mt-2 text-muted-foreground">
            Purchase pre-made prompts and configurations to fast-track your projects.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2" />
          Create Template
        </Button>
      </div>

      <div className="space-y-10">
        {templatesBySkill.map(([skill, skillTemplates]) => (
          <section key={skill}>
            <h2 className="text-2xl font-headline mb-4">{skill}</h2>
             <Carousel opts={{ align: 'start' }} className="w-full">
              <CarouselContent className="-ml-4">
                {skillTemplates.map((template) => (
                  <CarouselItem key={template.id} className="pl-4 basis-full sm:basis-1/2 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                    <TemplateCard
                      template={template}
                      isPurchased={userProfile?.purchasedTemplates?.includes(template.id) ?? false}
                      onPurchase={handlePurchase}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </section>
        ))}
      </div>
    </div>
  );
}
