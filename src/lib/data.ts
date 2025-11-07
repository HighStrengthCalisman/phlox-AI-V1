
import type { Template, Tournament, Skill, Course, Note } from './types';
import placeholderImages from './placeholder-images.json';

export const skills: Skill[] = [
  { id: 'vibecoding', name: 'Vibecoding', description: 'An immersive learning experience designed to fuse code with creativity.', gradient: 'from-purple-500 to-indigo-600', color: 'bg-purple-600' },
  { id: 'uiux', name: 'UI/UX Design with AI', description: 'Leverage AI to create stunning and intuitive user interfaces.', gradient: 'from-pink-500 to-red-500', color: 'bg-red-500' },
  { id: 'voice-ai', name: 'Voice AI', description: 'Build voice-controlled applications and conversational agents.', gradient: 'from-cyan-400 to-sky-500', color: 'bg-cyan-500' },
  { id: 'visual-generation', name: 'Visual Generation with AI', description: 'Create and manipulate images and videos with generative models.', gradient: 'from-orange-400 to-amber-500', color: 'bg-orange-500' },
  { id: 'automation-generation', name: 'Automation Generation', description: 'Automate complex tasks and workflows using AI.', gradient: 'from-blue-500 to-sky-600', color: 'bg-blue-600' },
  { id: 'content-writing', name: 'Content Writing with AI', description: 'Generate high-quality written content for any purpose.', gradient: 'from-green-500 to-emerald-600', color: 'bg-green-600' },
  { id: 'marketing-ads', name: 'AI for Marketing & Ads', description: 'Optimize your marketing campaigns and ad spend with AI.', gradient: 'from-rose-500 to-red-600', color: 'bg-red-600' },
  { id: 'social-media', name: 'AI for Social Media Content', description: 'Create engaging social media content at scale.', gradient: 'from-fuchsia-500 to-pink-600', color: 'bg-pink-600' },
  { id: 'data-analysis', name: 'Data Analysis with AI', description: 'Uncover insights from your data using machine learning.', gradient: 'from-indigo-400 to-purple-500', color: 'bg-indigo-500' },
  { id: 'presentations-docs', name: 'AI for Presentations & Documents', description: 'Craft compelling presentations and documents with AI-powered tools.', gradient: 'from-yellow-500 to-amber-600', color: 'bg-yellow-600'},
  { id: 'chatbot-creation', name: 'Chatbot Creation', description: 'Build and deploy intelligent and conversational chatbots.', gradient: 'from-blue-500 to-cyan-500', color: 'bg-blue-500'},
  { id: 'business-productivity', name: 'AI in Business & Productivity', description: 'Enhance your business operations and personal productivity with AI.', gradient: 'from-green-500 to-teal-500', color: 'bg-green-500'},
  { id: 'research-learning', name: 'AI for Research & Learning', description: 'Accelerate your research and learning process with AI assistants.', gradient: 'from-indigo-500 to-blue-600', color: 'bg-indigo-500'},
  { id: 'personal-branding', name: 'AI for Personal Branding & Portfolio', description: 'Build and manage your personal brand with AI-driven insights.', gradient: 'from-pink-500 to-rose-500', color: 'bg-pink-500'},
  { id: 'video-editing', name: 'AI for Video Editing & Motion Graphics', description: 'Automate and enhance your video editing and motion graphics workflow.', gradient: 'from-red-500 to-orange-600', color: 'bg-red-500'},
  { id: 'music-audio', name: 'AI in Music & Audio Generation', description: 'Create and manipulate music and audio with generative AI models.', gradient: 'from-purple-500 to-fuchsia-500', color: 'bg-purple-500'},
  { id: 'e-commerce', name: 'AI for E-Commerce', description: 'Optimize your e-commerce business with AI-powered solutions.', gradient: 'from-cyan-500 to-sky-500', color: 'bg-cyan-500'},
  { id: 'everyday-life', name: 'AI for Everyday Life', description: 'Discover how AI can assist you in your daily routines and tasks.', gradient: 'from-lime-500 to-green-600', color: 'bg-lime-500'},
];

export const templates: Template[] = [
  {
    id: 'template-01',
    name: 'AI Chatbot Prompt',
    description: 'A comprehensive prompt template for building advanced customer service chatbots.',
    price: 20,
    imageUrl: placeholderImages.templates['template-01'].url,
    imageHint: placeholderImages.templates['template-01'].hint,
  },
  {
    id: 'template-02',
    name: 'Image Recognition Model',
    description: 'Pre-configured template for a high-accuracy image recognition model.',
    price: 50,
    imageUrl: placeholderImages.templates['template-02'].url,
    imageHint: placeholderImages.templates['template-02'].hint,
  },
  {
    id: 'template-03',
    name: 'Sentiment Analysis API',
    description: 'A template for deploying a real-time sentiment analysis API.',
    price: 35,
    imageUrl: placeholderImages.templates['template-03'].url,
    imageHint: placeholderImages.templates['template-03'].hint,
  },
  {
    id: 'template-04',
    name: 'Generative Art Engine',
    description: 'Create stunning visuals with this generative art engine template.',
    price: 45,
    imageUrl: placeholderImages.templates['template-04'].url,
    imageHint: placeholderImages.templates['template-04'].hint,
  },
];

export const tournaments: Tournament[] = [
  {
    id: 'tourney-01',
    name: 'ML Prediction Challenge',
    description: 'Compete to build the most accurate prediction model.',
    prize: 1000,
    skill: 'Machine Learning',
    imageUrl: placeholderImages.tournaments['tourney-01'].url,
    imageHint: placeholderImages.tournaments['tourney-01'].hint,
  },
  {
    id: 'tourney-02',
    name: 'NLP Hackathon',
    description: 'Develop innovative solutions using natural language processing.',
    prize: 1500,
    skill: 'Natural Language Processing',
    imageUrl: placeholderImages.tournaments['tourney-02'].url,
    imageHint: placeholderImages.tournaments['tourney-02'].hint,
  },
  {
    id: 'tourney-03',
    name: 'CV Object Detection',
    description: 'The ultimate object detection accuracy competition.',
    prize: 1200,
    skill: 'Computer Vision',
    imageUrl: placeholderImages.tournaments['tourney-03'].url,
    imageHint: placeholderImages.tournaments['tourney-03'].hint,
  },
  {
    id: 'tourney-04',
    name: 'GenAI Creative Contest',
    description: 'Showcase your creativity with generative AI tools.',
    prize: 2000,
    skill: 'Generative AI',
    imageUrl: placeholderImages.tournaments['tourney-04'].url,
    imageHint: placeholderImages.tournaments['tourney-04'].hint,
  },
  {
    id: 'tourney-05',
    name: 'Data Science Showdown',
    description: 'Solve complex data problems and present your findings.',
    prize: 1800,
    skill: 'Data Science',
    imageUrl: placeholderImages.tournaments['tourney-05'].url,
    imageHint: placeholderImages.tournaments['tourney-05'].hint,
  },
];

export const courses: Course[] = [
    { id: 'course-01', title: 'Intro to Neural Networks', skill: 'Machine Learning', type: 'horizontal', badge: 'Beginner', category: 'basics' },
    { id: 'course-02', title: 'Python for Data Science', skill: 'Data Science', type: 'horizontal', badge: 'Essentials', category: 'basics' },
    { id: 'course-03', title: 'Understanding Transformers', skill: 'Natural Language Processing', type: 'horizontal', category: 'demanded' },
    { id: 'course-04', title: 'Computer Vision Fundamentals', skill: 'Computer Vision', type: 'horizontal', badge: 'Popular', category: 'demanded' },
    { id: 'course-05', title: 'Q-Learning Explained', skill: 'Reinforcement Learning', type: 'horizontal', category: 'projects' },
    { id: 'course-06', title: 'GANs for Image Generation', skill: 'Generative AI', type: 'horizontal', category: 'projects' },
    { id: 'course-07', title: 'Advanced NLP with SpaCy', skill: 'Natural Language Processing', type: 'horizontal', category: 'next' },
    { id: 'course-08', title: 'Object Detection with YOLO', skill: 'Computer Vision', type: 'horizontal', category: 'next' },
    { id: 'course-09', title: 'Deep Reinforcement Learning', skill: 'Reinforcement Learning', type: 'horizontal', category: 'career' },
    { id: 'course-10', title: 'Fine-tuning LLMs', skill: 'Generative AI', type: 'horizontal', category: 'career' },

    { id: 'course-11', title: 'TensorFlow', skill: 'Machine Learning', type: 'circle', category: 'tools' },
    { id: 'course-12', title: 'PyTorch', skill: 'Machine Learning', type: 'circle', category: 'tools' },
    { id: 'course-13', title: 'Scikit-learn', skill: 'Data Science', type: 'circle', category: 'tools' },
    { id: 'course-14', title: 'Hugging Face', skill: 'Natural Language Processing', type: 'circle', category: 'tools' },
    { id: 'course-15', title: 'OpenCV', skill: 'Computer Vision', type: 'circle', category: 'tools' },
    { id: 'course-16', title: 'Pandas', skill: 'Data Science', type: 'circle', category: 'tools' },
];

export const notes: Note[] = [
  {
    id: 'note-01',
    title: 'The Unreasonable Effectiveness of Recurrent Neural Networks',
    tags: ['NLP', 'Deep Learning', 'Architecture'],
    price: 15,
    content: 'The world of sequential data is vast and complex, and RNNs provide a powerful tool to navigate it. This note explores the fundamental architecture of RNNs, their applications in natural language processing, and the challenges they face, such as vanishing gradients. We will delve into variants like LSTMs and GRUs that were developed to overcome these limitations, providing a comprehensive overview for both beginners and practitioners.',
    category: 'community'
  },
  {
    id: 'note-vibecoding',
    title: 'Why Everyone is Talking About Vibecoding',
    tags: ['Immersive', 'Creative', 'Code'],
    price: 0,
    content: 'An immersive learning experience designed to fuse code with creativity. Get ready to explore AI concepts in a whole new dimension.',
    badge: 'Featured',
    category: 'basics'
  },
  {
    id: 'note-quickstart-1',
    title: 'The Art of the Prompt',
    tags: ['Prompt Engineering', 'GenAI', 'Beginner'],
    price: 0,
    content: 'Learn how to craft effective prompts to get the most out of large language models. This note covers the basics of prompt engineering, including techniques like zero-shot, few-shot, and chain-of-thought prompting.',
    category: 'pro-tips'
  },
  {
    id: 'note-quickstart-2',
    title: 'Getting Started with Generative AI',
    tags: ['GenAI', 'Introduction', 'Images'],
    price: 0,
    content: 'A beginner-friendly introduction to the world of generative AI. This note explores what generative AI is, how it works, and how you can start creating your own images, text, and more.',
    category: 'basics'
  }
];
