import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Template } from '@/lib/types';
import { Coins, Download, Star } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';

interface TemplateCardProps {
  template: Template;
  isPurchased: boolean;
  onPurchase: (templateId: string, price: number) => void;
}

export function TemplateCard({ template, isPurchased, onPurchase }: TemplateCardProps) {
  return (
    <div className="h-full flex flex-col rounded-2xl bg-gradient-to-b from-[rgba(131,97,255,0.5)] to-[rgba(55,6,235,0.5)] p-px shadow-[0_0_15px_rgba(131,97,255,0.5)]">
      <Card className="flex flex-col flex-1 overflow-hidden transition-all !border-none !shadow-none bg-card">
        <CardHeader className="p-0">
          <Image
            src={template.imageUrl}
            alt={template.name}
            width={600}
            height={400}
            className="aspect-video w-full object-cover"
            data-ai-hint={template.imageHint}
          />
        </CardHeader>
        <CardContent className="flex-1 p-6 space-y-2">
          <CardTitle className="font-headline text-lg">{template.name}</CardTitle>
          <CardDescription className="text-xs">{template.description}</CardDescription>
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
            <p>By Aifluence</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span>4.8</span>
              </div>
              <div className="flex items-center gap-1">
                <Download className="w-3 h-3" />
                <span>1.2k</span>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-6 pt-0">
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-accent">
              <Coins className="h-5 w-5" />
              <span>{template.price}</span>
            </div>
             {isPurchased ? (
              <Button variant="outline" disabled>Purchased</Button>
            ) : (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button>Purchase</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle className='font-headline'>Confirm Purchase</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to purchase "{template.name}" for {template.price} credits? This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onPurchase(template.id, template.price)}>
                      Confirm
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}