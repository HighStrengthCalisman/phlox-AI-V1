
'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { GradientSearchIcon } from '@/components/shared/GradientSearchIcon';

export function SearchButton() {
  const router = useRouter();

  return (
    <Button
      variant="outline"
      className="search-gradient relative w-full justify-start text-white border-2 border-primary/50 h-10 text-sm"
      onClick={() => router.push('/search')}
    >
      <GradientSearchIcon className="mr-2" />
      Search courses, templates, and more...
    </Button>
  );
}
