'use client';
import { HorizontalCourseCard } from '@/components/shared/HorizontalCourseCard';
import { courses } from '@/lib/data';

export default function CoursesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">All Courses</h1>
        <p className="mt-2 text-muted-foreground">
          Browse our full catalog of AI courses.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.filter(c => c.type === 'horizontal').map((course) => (
            <HorizontalCourseCard course={course} key={course.id} />
        ))}
      </div>
    </div>
  );
}
