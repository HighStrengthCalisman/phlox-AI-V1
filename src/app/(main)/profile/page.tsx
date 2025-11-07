
'use client';

import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { Coins, LogOut, Upload } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { courses, notes, templates } from '@/lib/data';
import { HorizontalCourseCard } from '@/components/shared/HorizontalCourseCard';
import { TemplateCard } from '@/components/templates/TemplateCard';

export default function ProfilePage() {
  const { user, userProfile } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'AI';
    const names = name.split(' ');
    if (names.length > 1) {
      return names[0][0] + names[names.length - 1][0];
    }
    return name.slice(0, 2);
  };
  
  const userNotes = notes.filter(note => userProfile?.purchasedNotes?.includes(note.id));
  const userTemplates = templates.filter(template => userProfile?.purchasedTemplates?.includes(template.id));
  const userCourses = courses.filter(course => userProfile?.purchasedCourses?.includes(course.id));

  return (
    <div className="container mx-auto max-w-7xl space-y-8">
      <h1 className="text-3xl font-bold font-headline icon-gradient">Profile</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Account Details */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl p-px" style={{ background: 'linear-gradient(to bottom, #8361FF, #3706EB)'}}>
            <Card className="!border-none bg-black rounded-2xl">
              <CardHeader className="flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 mb-4">
                  <AvatarImage src={user?.photoURL ?? undefined} alt={userProfile?.displayName ?? 'User'} />
                  <AvatarFallback className="text-3xl">{getInitials(userProfile?.displayName)}</AvatarFallback>
                </Avatar>
                <CardTitle className="text-2xl font-semibold">{userProfile?.displayName || 'AI User'}</CardTitle>
                <CardDescription>{userProfile?.email}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-center gap-2 text-2xl font-bold text-primary">
                  <Coins />
                  <span>{userProfile?.credits ?? 0} Credits</span>
                </div>
                 <Button variant="outline" className="w-full background-gradient text-black font-bold border-0">
                  <Upload className="mr-2 h-4 w-4" />
                  Change Photo
                </Button>
                <Button onClick={handleLogout} variant="link" className="w-full text-muted-foreground">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Column: Update Profile */}
        <div className="lg:col-span-2">
           <div className="rounded-2xl p-px h-full" style={{ background: 'linear-gradient(to bottom, #8361FF, #3706EB)'}}>
              <Card className="!border-none bg-black h-full rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl">Update Profile</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" defaultValue={userProfile?.displayName ?? ''} className="search-gradient border-primary/50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" value={userProfile?.email ?? ''} readOnly className="search-gradient border-primary/50" />
                  </div>
                  <Button className="background-gradient text-black font-bold border-0">Save Changes</Button>
                </CardContent>
              </Card>
           </div>
        </div>
      </div>

      {/* My Content Tabs */}
      <div className="space-y-4">
        <Tabs defaultValue="notes" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="notes">My Notes</TabsTrigger>
            <TabsTrigger value="templates">My Templates</TabsTrigger>
            <TabsTrigger value="courses">My Courses</TabsTrigger>
          </TabsList>
          <TabsContent value="notes" className="mt-6">
            {userNotes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userNotes.map(note => <HorizontalCourseCard key={note.id} course={note as any} />)}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">You haven't unlocked any notes yet.</p>
            )}
          </TabsContent>
          <TabsContent value="templates" className="mt-6">
             {userTemplates.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {userTemplates.map(template => <TemplateCard key={template.id} template={template} isPurchased={true} onPurchase={() => {}} />)}
                </div>
                ) : (
                <p className="text-center text-muted-foreground py-8">You haven't purchased any templates yet.</p>
            )}
          </TabsContent>
          <TabsContent value="courses" className="mt-6">
            {userCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {userCourses.map(course => <HorizontalCourseCard key={course.id} course={course} />)}
                </div>
                ) : (
                <p className="text-center text-muted-foreground py-8">You haven't enrolled in any courses yet.</p>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
