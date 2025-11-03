export type UserProfile = {
  uid: string;
  email: string | null;
  displayName: string | null;
  credits: number;
  purchasedNotes: string[];
  purchasedTemplates: string[];
  purchasedCourses: string[];
  selectedSkills: string[];
};

export type Template = {
  id: string;
  name:string;
  description: string;
  price: number;
  imageUrl: string;
  imageHint: string;
};

export type Tournament = {
  id: string;
  name: string;
  description: string;
  prize: number;
  skill: string;
  imageUrl: string;
  imageHint: string;
};

export type Skill = {
  id: string;
  name: string;
  description: string;
  gradient: string;
  color: string;
};

export type Course = {
  id: string;
  title: string;
  skill: string;
  type: 'horizontal' | 'circle';
  badge?: string;
};

export type Note = {
  id: string;
  title: string;
  tags: string[];
  price: number;
  content: string;
  badge?: string;
};

export const ALL_SKILLS = [
  'Vibecoding',
  'UI/UX Design with AI',
  'Voice AI',
  'Visual Generation with AI',
  'Automation Generation',
  'Content Writing with AI',
  'AI for Marketing & Ads',
  'AI for Social Media Content',
  'AI for Presentations',
  'Data Analysis with AI',
];
