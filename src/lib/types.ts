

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
  gradient: { from: string; to: string };
  color: string;
};

export type Course = {
  id: string;
  title: string;
  skill: string;
  type: 'horizontal' | 'circle';
  badge?: string;
  category?: 'basics' | 'demanded' | 'tools' | 'projects' | 'career' | 'next' | 'tools-needed' | 'tools-needed-voice' | 'tools-needed-vg' | 'tools-needed-ag' | 'tools-needed-cw' | 'tools-needed-marketing' | 'tools-needed-social' | 'tools-needed-da' | 'tools-needed-pd' | 'tools-needed-chatbot';
  toolCategory?: 'design' | 'research' | 'testing' | 'ai' | 'core' | 'services' | 'essentials' | 'scaling' | 'analytics' | 'primary-video' | 'primary-image' | 'support' | 'reference' | 'hardware' | 'core-ai' | 'technical' | 'multimodal-tools' | 'landing-page' | 'ai-copywriting' | 'platforms' | 'creativity' | 'infrastructure' | 'ai-model' | 'brand-voice' | 'transcription' | 'production' | 'ai-models' | 'bi-visualization' | 'programming-analysis' | 'spreadsheet-data' | 'infra-support' | 'presentation-design' | 'document-creation' | 'research-analysis' | 'visual-asset-tools' | 'builders' | 'integrations' | 'data-messaging';
};

export type Note = {
  id: string;
  title: string;
  tags: string[];
  price: number;
  content: string;
  badge?: string;
  category?: 'basics' | 'pro-tips' | 'community' | 'demanded' | 'tools' | 'projects' | 'career' | 'next' | 'core' | 'software' | 'beginner-tutorials' | 'mini-projects' | 'case-studies' | 'community-creations' | 'skill-challenges' | 'trends-updates' | 'beginner-tutorials-voice' | 'mini-projects-voice' | 'case-studies-voice' | 'community-creations-voice' | 'skill-challenges-voice' | 'trends-updates-voice' | 'beginner-tutorials-vg' | 'mini-projects-vg' | 'case-studies-vg' | 'community-creations-vg' | 'skill-challenges-vg' | 'trends-updates-vg' | 'beginner-tutorials-ag' | 'mini-projects-ag' | 'case-studies-ag' | 'community-creations-ag' | 'skill-challenges-ag' | 'trends-updates-ag' | 'beginner-tutorials-cw' | 'mini-projects-cw' | 'case-studies-cw' | 'community-creations-cw' | 'skill-challenges-cw' | 'trends-updates-cw' | 'beginner-tutorials-marketing' | 'mini-projects-marketing' | 'case-studies-marketing' | 'community-creations-marketing' | 'skill-challenges-marketing' | 'trends-updates-marketing' | 'beginner-tutorials-social' | 'mini-projects-social' | 'case-studies-social' | 'community-creations-social' | 'skill-challenges-social' | 'trends-updates-social' | 'beginner-tutorials-da' | 'mini-projects-da' | 'case-studies-da' | 'community-creations-da' | 'skill-challenges-da' | 'trends-updates-da' | 'beginner-tutorials-pd' | 'mini-projects-pd' | 'case-studies-pd' | 'community-creations-pd' | 'skill-challenges-pd' | 'trends-updates-pd' | 'beginner-tutorials-chatbot' | 'mini-projects-chatbot' | 'case-studies-chatbot' | 'community-creations-chatbot' | 'skill-challenges-chatbot' | 'trends-updates-chatbot';
  subCategory?: string;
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
  'Data Analysis with AI',
  'AI for Presentations & Documents',
  'Chatbot Creation',
  'AI in Business & Productivity',
  'AI for Research & Learning',
  'AI for Personal Branding & Portfolio',
  'AI for Video Editing & Motion Graphics',
  'AI in Music & Audio Generation',
  'AI for E-Commerce',
  'AI for Everyday Life',
];

    
