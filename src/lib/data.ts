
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
    // UI/UX Tools as Circle Courses
    ...[
      { id: 'uiux-tool-1', title: 'Figma', skill: 'UI/UX', toolCategory: 'design' },
      { id: 'uiux-tool-2', title: 'Adobe XD', skill: 'UI/UX', toolCategory: 'design' },
      { id: 'uiux-tool-3', title: 'Sketch', skill: 'UI/UX', toolCategory: 'design' },
      { id: 'uiux-tool-4', title: 'FigJam', skill: 'UI/UX', toolCategory: 'design' },
      { id: 'uiux-tool-5', title: 'Whimsical', skill: 'UI/UX', toolCategory: 'design' },
      { id: 'uiux-tool-6', title: 'Balsamiq (wireframing)', skill: 'UI/UX', toolCategory: 'design' },
      { id: 'uiux-tool-7', title: 'Dribbble', skill: 'UI/UX', toolCategory: 'research' },
      { id: 'uiux-tool-8', title: 'Behance', skill: 'UI/UX', toolCategory: 'research' },
      { id: 'uiux-tool-9', title: 'Mobbin', skill: 'UI/UX', toolCategory: 'research' },
      { id: 'uiux-tool-10', title: 'Uplabs', skill: 'UI/UX', toolCategory: 'research' },
      { id: 'uiux-tool-11', title: 'Awwwards', skill: 'UI/UX', toolCategory: 'research' },
      { id: 'uiux-tool-12', title: 'Sharpen.design (UX prompts)', skill: 'UI/UX', toolCategory: 'research' },
      { id: 'uiux-tool-13', title: 'Maze', skill: 'UI/UX', toolCategory: 'testing' },
      { id: 'uiux-tool-14', title: 'Useberry', skill: 'UI/UX', toolCategory: 'testing' },
      { id: 'uiux-tool-15', title: 'Optimal Workshop', skill: 'UI/UX', toolCategory: 'testing' },
      { id: 'uiux-tool-16', title: 'AB testing platforms', skill: 'UI/UX', toolCategory: 'testing' },
      { id: 'uiux-tool-17', title: 'Hotjar (heatmaps)', skill: 'UI/UX', toolCategory: 'testing' },
      { id: 'uiux-tool-18', title: 'ChatGPT for UX writing', skill: 'UI/UX', toolCategory: 'ai' },
      { id: 'uiux-tool-19', title: 'Galileo AI for UI mocks', skill: 'UI/UX', toolCategory: 'ai' },
      { id: 'uiux-tool-20', title: 'Midjourney for visual direction', skill: 'UI/UX', toolCategory: 'ai' },
    ].map(tool => ({ ...tool, type: 'circle', category: 'tools-needed' } as Course)),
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
    id: 'note-quickstart-1',
    title: 'The Art of the Prompt',
    tags: ['Prompt Engineering', 'Generative AI', 'Beginner'],
    price: 0,
    content: 'Learn how to craft effective prompts to get the most out of large language models. This note covers the basics of prompt engineering, including techniques like zero-shot, few-shot, and chain-of-thought prompting.',
    category: 'pro-tips'
  },
  {
    id: 'note-demanded-1',
    title: 'Building with the Gemini API',
    tags: ['Generative AI', 'API', 'Gemini'],
    price: 10,
    content: 'Explore the power of Google\'s Gemini API. This note walks you through setting up your environment and making your first API calls for text generation.',
    category: 'demanded'
  },
  {
    id: 'note-demanded-2',
    title: 'Fine-Tuning a BERT Model',
    tags: ['Machine Learning', 'NLP', 'Fine-tuning'],
    price: 15,
    content: 'Take your NLP skills to the next level by fine-tuning a pre-trained BERT model for a custom text classification task. A step-by-step tutorial.',
    category: 'demanded'
  },
  {
    id: 'note-tools-1',
    title: 'Intro to TensorFlow',
    tags: ['Machine Learning', 'TensorFlow', 'Deep Learning'],
    price: 5,
    content: 'A quick-start guide to TensorFlow, the popular open-source library for machine learning. Learn about tensors, variables, and building simple models.',
    category: 'tools'
  },
  {
    id: 'note-tools-2',
    title: 'Visualizing Data with Matplotlib',
    tags: ['Data Science', 'Matplotlib', 'Data Visualization'],
    price: 5,
    content: 'Learn how to create a wide range of static, animated, and interactive visualizations in Python with the Matplotlib library.',
    category: 'tools'
  },
  {
    id: 'note-projects-1',
    title: 'Challenge: Titanic Survival Prediction',
    tags: ['Machine Learning', 'Data Science', 'Classification'],
    price: 0,
    content: 'A classic Kaggle competition. This note provides a starter notebook and challenges you to build a model that predicts passenger survival on the Titanic.',
    category: 'projects'
  },
  {
    id: 'note-projects-2',
    title: 'Challenge: Generate a Story',
    tags: ['Generative AI', 'NLP', 'Creative AI'],
    price: 0,
    content: 'Use a pre-trained language model to generate a short story based on a starting prompt. This challenge focuses on creativity and prompt engineering.',
    category: 'projects'
  },
  {
    id: 'note-pro-tips-1',
    title: 'Understanding Learning Rates',
    tags: ['Machine Learning', 'Deep Learning', 'Optimization'],
    price: 5,
    content: 'A deep dive into one of the most important hyperparameters in model training. Learn how to choose and schedule learning rates for better performance.',
    category: 'pro-tips'
  },
  {
    id: 'note-community-1',
    title: 'The Rise of Vector Databases',
    tags: ['Data Science', 'Generative AI', 'Databases'],
    price: 10,
    content: 'A community-written article on why vector databases are becoming essential for building modern AI applications, especially for retrieval-augmented generation (RAG).',
    category: 'community'
  },
  {
    id: 'note-career-1',
    title: 'Building a Data Science Portfolio',
    tags: ['Data Science', 'Career', 'Projects'],
    price: 5,
    content: 'Learn how to showcase your data science skills effectively. This note covers what to include in your portfolio and how to present your projects.',
    category: 'career'
  },
  {
    id: 'note-next-1',
    title: 'Introduction to MLOps',
    tags: ['Machine Learning', 'MLOps', 'Deployment'],
    price: 15,
    content: 'Go beyond model training. This note introduces the key concepts of Machine Learning Operations (MLOps) to help you version, deploy, and monitor models in production.',
    category: 'next'
  },
  {
    id: 'note-core-1',
    title: 'What is Vibecoding?',
    tags: ['Vibecoding', 'Core'],
    price: 0,
    content: 'Discover the fundamental principles of Vibecoding and how it revolutionizes app development.',
    category: 'core'
  },
  {
    id: 'note-vibecoding',
    title: 'Why Everyone is Talking About Vibecoding',
    tags: ['Immersive', 'Creative', 'Code'],
    price: 0,
    content: 'An immersive learning experience designed to fuse code with creativity. Get ready to explore AI concepts in a whole new dimension.',
    badge: 'Featured',
    category: 'core'
  },
  {
    id: 'note-core-2',
    title: 'How AI Changed the Way We Code',
    tags: ['AI', 'Coding', 'Core'],
    price: 0,
    content: 'Explore the impact of AI on modern software development practices.',
    category: 'core'
  },
  {
    id: 'note-core-3',
    title: 'The Vibecoding Workflow: Idea → App',
    tags: ['Vibecoding', 'Workflow', 'Core'],
    price: 0,
    content: 'Learn the step-by-step process of turning an idea into a functional application using Vibecoding.',
    category: 'core'
  },
  {
    id: 'note-core-4',
    title: 'Vibecoding Tools Ranked: Easiest to Hardest',
    tags: ['Vibecoding', 'Tools', 'Core'],
    price: 0,
    content: 'A comprehensive ranking of Vibecoding tools to help you choose the right one for your project.',
    category: 'core'
  },
  {
    id: 'note-core-5',
    title: 'First App You Can Build in 10 Minutes',
    tags: ['Vibecoding', 'Beginner', 'Core'],
    price: 0,
    content: 'A quick and easy tutorial to build your very first application using Vibecoding.',
    category: 'core'
  },
  {
    id: 'note-core-6',
    title: 'Limitations You Should Know Before Starting',
    tags: ['Vibecoding', 'Limitations', 'Core'],
    price: 0,
    content: 'Understand the current limitations of Vibecoding to set realistic expectations for your projects.',
    category: 'core'
  },
  {
    id: 'note-core-7',
    title: 'Beginner Mistakes to Avoid in Vibecoding',
    tags: ['Vibecoding', 'Beginner', 'Core'],
    price: 0,
    content: 'Learn from common mistakes to accelerate your learning curve in Vibecoding.',
    category: 'core'
  },
  {
    id: 'note-core-8',
    title: 'When to Use Vibecoding vs Traditional Coding',
    tags: ['Vibecoding', 'Comparison', 'Core'],
    price: 0,
    content: 'An insightful comparison to help you decide when to use Vibecoding and when to stick with traditional coding.',
    category: 'core'
  },
  {
    id: 'note-core-9',
    title: 'The Future of App Building with AI',
    tags: ['AI', 'Future', 'Core'],
    price: 0,
    content: 'A glimpse into the future of application development and the role AI will play.',
    category: 'core'
  },
  {
    id: 'note-software-1',
    title: 'Introduction to Lovable',
    tags: ['Software', 'Lovable'],
    price: 0,
    content: 'A beginner\'s guide to Lovable, a powerful tool for AI-driven development.',
    category: 'software'
  },
  {
    id: 'note-software-2',
    title: 'Introduction to Bolt',
    tags: ['Software', 'Bolt'],
    price: 0,
    content: 'Learn the basics of Bolt and how it can streamline your development workflow.',
    category: 'software'
  },
  {
    id: 'note-software-3',
    title: 'Introduction to Replit',
    tags: ['Software', 'Replit'],
    price: 0,
    content: 'Discover the power of Replit for collaborative, in-browser coding and AI development.',
    category: 'software'
  },
  {
    id: 'note-software-4',
    title: 'Introduction to Firebase Studio',
    tags: ['Software', 'Firebase'],
    price: 0,
    content: 'Get started with Firebase Studio for building and managing your AI-powered applications.',
    category: 'software'
  },
  {
    id: 'note-software-5',
    title: 'Introduction to V0',
    tags: ['Software', 'V0'],
    price: 0,
    content: 'An introduction to V0 and its capabilities for generating UI components with AI.',
    category: 'software'
  },
  {
    id: 'note-software-6',
    title: 'Introduction to Windsurf',
    tags: ['Software', 'Windsurf'],
    price: 0,
    content: 'Learn how to use Windsurf to accelerate your AI project development.',
    category: 'software'
  },
  {
    id: 'note-software-7',
    title: 'Introduction to Cursor',
    tags: ['Software', 'Cursor'],
    price: 0,
    content: 'Explore Cursor, the AI-first code editor, and its powerful features.',
    category: 'software'
  },
  {
    id: 'note-software-8',
    title: 'Introduction to Claude Code',
    tags: ['Software', 'Claude'],
    price: 0,
    content: 'Get acquainted with Claude Code and how it can assist you in writing better code faster.',
    category: 'software'
  },
  // UI/UX Beginner Tutorials
  ...[
    { id: 'uiux-beginner-1', title: 'Understanding UI vs UX', category: 'beginner-tutorials' },
    { id: 'uiux-beginner-2', title: 'Psychology of users (BJ Fogg & Dual Process Theory)', category: 'beginner-tutorials' },
    { id: 'uiux-beginner-3', title: 'Design Thinking Framework', category: 'beginner-tutorials' },
    { id: 'uiux-beginner-4', title: 'What is a design problem?', category: 'beginner-tutorials' },
    { id: 'uiux-beginner-5', title: 'User journeys & flows', category: 'beginner-tutorials' },
    { id: 'uiux-beginner-6', title: 'Information architecture basics', category: 'beginner-tutorials' },
    { id: 'uiux-beginner-7', title: 'Wireframing fundamentals', category: 'beginner-tutorials' },
    { id: 'uiux-beginner-8', title: 'Atomic design explained simply', category: 'beginner-tutorials' },
    { id: 'uiux-beginner-9', title: 'Visual hierarchy principles', category: 'beginner-tutorials' },
    { id: 'uiux-beginner-10', title: 'Introduction to typography', category: 'beginner-tutorials' },
    { id: 'uiux-beginner-11', title: 'Colour theory basics for UI', category: 'beginner-tutorials' },
    { id: 'uiux-beginner-12', title: 'Layout & grid systems', category: 'beginner-tutorials' },
    { id: 'uiux-beginner-13', title: 'UX writing fundamentals', category: 'beginner-tutorials' },
    { id: 'uiux-beginner-14', title: 'Accessibility basics (WCAG intro)', category: 'beginner-tutorials' },
    { id: 'uiux-beginner-15', title: 'How to observe real-world UX patterns', category: 'beginner-tutorials' },
  ].map(note => ({ ...note, tags: ['UI/UX', 'Beginner'], price: 5, content: `Learn about ${note.title}.` })),
  // UI/UX Mini Projects
  ...[
    { id: 'uiux-project-1', title: 'Daily UI redesigns (login screens, dashboards, cards)', category: 'mini-projects' },
    { id: 'uiux-project-2', title: 'Redesign your college app', category: 'mini-projects' },
    { id: 'uiux-project-3', title: 'To-do list app UI', category: 'mini-projects' },
    { id: 'uiux-project-4', title: 'Weather app interface', category: 'mini-projects' },
    { id: 'uiux-project-5', title: 'Food delivery mini-app UI', category: 'mini-projects' },
    { id: 'uiux-project-6', title: 'E-commerce product page redesign', category: 'mini-projects' },
    { id: 'uiux-project-7', title: 'Create a digital wallet UI', category: 'mini-projects' },
    { id: 'uiux-project-8', title: 'Build a music app playlist screen', category: 'mini-projects' },
    { id: 'uiux-project-9', title: 'Design a personal finance tracker', category: 'mini-projects' },
    { id: 'uiux-project-10', title: 'Restaurant menu mobile UI', category: 'mini-projects' },
    { id: 'uiux-project-11', title: 'Mock travel booking app', category: 'mini-projects' },
    { id: 'uiux-project-12', title: 'Subscription paywall screen layout', category: 'mini-projects' },
    { id: 'uiux-project-13', title: 'Onboarding flow (3–5 screens)', category: 'mini-projects' },
    { id: 'uiux-project-14', title: 'Chat app redesign', category: 'mini-projects' },
    { id: 'uiux-project-15', title: 'Chrome extension UI exploration', category: 'mini-projects' },
  ].map(note => ({ ...note, tags: ['UI/UX', 'Project'], price: 10, content: `A project brief for: ${note.title}.` })),
  // UI/UX Case Studies
  ...[
    { id: 'uiux-study-1', title: 'Complete redesign of a budgeting app', category: 'case-studies' },
    { id: 'uiux-study-2', title: 'Food delivery UX flow study', category: 'case-studies' },
    { id: 'uiux-study-3', title: 'E-commerce checkout improvement', category: 'case-studies' },
    { id: 'uiux-study-4', title: 'Mobile banking app redesign', category: 'case-studies' },
    { id: 'uiux-study-5', title: 'Habit tracking app redesign', category: 'case-studies' },
    { id: 'uiux-study-6', title: 'Health & fitness dashboard case study', category: 'case-studies' },
    { id: 'uiux-study-7', title: 'Travel booking friction analysis', category: 'case-studies' },
    { id: 'uiux-study-8', title: 'OTT app navigation improvement', category: 'case-studies' },
    { id: 'uiux-study-9', title: 'Social media “New Feature UX” redesign', category: 'case-studies' },
    { id: 'uiux-study-10', title: 'Accessibility-focused case study', category: 'case-studies' },
    { id: 'uiux-study-11', title: 'Dark mode vs light mode usability', category: 'case-studies' },
    { id: 'uiux-study-12', title: 'High-fidelity prototype walkthrough', category: 'case-studies' },
    { id: 'uiux-study-13', title: 'Redesigning Instagram Reels page', category: 'case-studies' },
    { id: 'uiux-study-14', title: 'Improving Amazon-style product filters', category: 'case-studies' },
    { id: 'uiux-study-15', title: 'Reducing drop-off in onboarding flows', category: 'case-studies' },
  ].map(note => ({ ...note, tags: ['UI/UX', 'Case Study'], price: 15, content: `A deep dive case study on: ${note.title}.` })),
  // UI/UX Community Creations
  ...[
    { id: 'uiux-community-1', title: 'Weekly UI replica challenge', category: 'community-creations' },
    { id: 'uiux-community-2', title: 'UX teardown of trending apps', category: 'community-creations' },
    { id: 'uiux-community-3', title: 'Figma community component library', category: 'community-creations' },
    { id: 'uiux-community-4', title: 'Icon creation challenge', category: 'community-creations' },
    { id: 'uiux-community-5', title: 'Micro-interaction creation', category: 'community-creations' },
    { id: 'uiux-community-6', title: 'Task: redesign each other\'s UI', category: 'community-creations' },
    { id: 'uiux-community-7', title: 'Monthly collab mini-project', category: 'community-creations' },
    { id: 'uiux-community-8', title: 'Public portfolio review', category: 'community-creations' },
    { id: 'uiux-community-9', title: 'Dark mode contest', category: 'community-creations' },
    { id: 'uiux-community-10', title: 'Redesign challenge with constraints', category: 'community-creations' },
    { id: 'uiux-community-11', title: '“Fix this UI” community submissions', category: 'community-creations' },
    { id: 'uiux-community-12', title: 'Community-voted best design of the month', category: 'community-creations' },
  ].map(note => ({ ...note, tags: ['UI/UX', 'Community'], price: 0, content: `Join the community in: ${note.title}.` })),
  // UI/UX Skill Challenges
  ...[
    { id: 'uiux-challenge-1', title: '7-day UI challenge', category: 'skill-challenges' },
    { id: 'uiux-challenge-2', title: '30-minute low-fidelity wireframe challenge', category: 'skill-challenges' },
    { id: 'uiux-challenge-3', title: 'Redesign an app using only 2 colours', category: 'skill-challenges' },
    { id: 'uiux-challenge-4', title: 'Accessibility conversion challenge', category: 'skill-challenges' },
    { id: 'uiux-challenge-5', title: 'No-text UI challenge (icons only)', category: 'skill-challenges' },
    { id: 'uiux-challenge-6', title: '1-component-per-day design sprint', category: 'skill-challenges' },
    { id: 'uiux-challenge-7', title: 'Build a micro-interaction with a tool', category: 'skill-challenges' },
    { id: 'uiux-challenge-8', title: 'Rearrange bad layout into a clean one', category: 'skill-challenges' },
    { id: 'uiux-challenge-9', title: 'UX observation of 5 apps', category: 'skill-challenges' },
    { id: 'uiux-challenge-10', title: 'Make a landing page hero section in 20 min', category: 'skill-challenges' },
    { id: 'uiux-challenge-11', title: 'Redesign Instagram story viewer', category: 'skill-challenges' },
    { id: 'uiux-challenge-12', title: 'Redesign a cringe-looking website', category: 'skill-challenges' },
    { id: 'uiux-challenge-13', title: 'Create a minimal design system', category: 'skill-challenges' },
    { id: 'uiux-challenge-14', title: 'Make a UX case study in 2 hours', category: 'skill-challenges' },
    { id: 'uiux-challenge-15', title: 'WCAG compliance audit challenge', category: 'skill-challenges' },
  ].map(note => ({ ...note, tags: ['UI/UX', 'Challenge'], price: 5, content: `Test your skills with the: ${note.title}.` })),
  // UI/UX Trends & Updates
  ...[
    { id: 'uiux-trend-1', title: 'Minimalism', category: 'trends-updates' },
    { id: 'uiux-trend-2', title: 'Brutalism UI', category: 'trends-updates' },
    { id: 'uiux-trend-3', title: 'Glassmorphism', category: 'trends-updates' },
    { id: 'uiux-trend-4', title: 'Neumorphism 2.0', category: 'trends-updates' },
    { id: 'uiux-trend-5', title: 'Dynamic colour systems (Material 3)', category: 'trends-updates' },
    { id: 'uiux-trend-6', title: 'Motion UI & micro-interactions', category: 'trends-updates' },
    { id: 'uiux-trend-7', title: 'AI-assisted design workflows', category: 'trends-updates' },
    { id: 'uiux-trend-8', title: 'Personalised UX based on behaviour', category: 'trends-updates' },
    { id: 'uiux-trend-9', title: 'Accessibility-first design', category: 'trends-updates' },
    { id: 'uiux-trend-10', title: 'Gesture-based navigation', category: 'trends-updates' },
    { id: 'uiux-trend-11', title: 'Voice UI & multimodal UX', category: 'trends-updates' },
    { id: 'uiux-trend-12', title: '3D UI and futuristic UIs', category: 'trends-updates' },
    { id: 'uiux-trend-13', title: 'Chat-based interfaces', category: 'trends-updates' },
    { id: 'uiux-trend-14', title: 'Design tokens in design systems', category: 'trends-updates' },
    { id: 'uiux-trend-15', title: 'Real-time collaborative prototyping', category: 'trends-updates' },
  ].map(note => ({ ...note, tags: ['UI/UX', 'Trends'], price: 2, content: `Learn about the latest trend: ${note.title}.` })),
];

