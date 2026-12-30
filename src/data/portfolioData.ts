export interface SocialLink {
  label: string;
  url: string;
  icon: 'github' | 'linkedin' | 'scholar' | 'leetcode' | 'codeforces' | 'twitter';
  hoverColor: string;
}

const ASSET_BASE_URL =
  'https://samrawit-g-birhanu.github.io/portfolio/assets/';

const assetUrl = (path: string) =>
  `${ASSET_BASE_URL}${path.replace(/^\/*assets\/+/, '')}`;

export interface Email {
  label: string;
  address: string;
}

export interface Stat {
  value: string;
  labelTop: string;
  labelBottom: string;
}

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
  images?: string[];
  detail?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  link: string;
  bullets?: string[];
  description?: string;
}

export interface OtherExperienceItem {
  company: string;
  role: string;
  period: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  highlight: string;
}

export interface Publication {
  title: string;
  status: 'published' | 'in-progress';
  type: string;
  description: string;
  advisor?: string;
  link?: string;
  detail?: string;
}

export interface BlogBlock {
  type: 'text' | 'image';
  content?: string;
  url?: string;
  caption?: string;
}

export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  published: boolean;
  publishedAt: string;
  coverImage: string;
  blocks: BlogBlock[];
}

export interface Skill {
  name: string;
  category: string;
}

export interface NavLink {
  id: string;
  label: string;
  icon: 'home' | 'projects' | 'experience' | 'education' | 'publications' | 'skills' | 'contact';
}

export const portfolioData = {
  name: 'Samrawit Guangul Birhanu',
  title: 'Software Engineer',
  tagline: 'Software engineer and founder building web, mobile, and AI-powered digital solutions.',
  location: 'Addis Ababa, Ethiopia',
  profileImage: assetUrl('assets/samrawit-profile.png'),
  resumeUrl: assetUrl('assets/Samrawit_Guangul_Birhanu_resume.pdf'),

  heroTitle: 'Software',
  heroSubtitle: 'Engineer',
  heroDescription: 'Computer Science and Engineering graduate, software developer, and founder delivering responsive websites, mobile applications, and end-to-end digital solutions.',

  stats: [
    { value: '+100', labelTop: 'Mobile App', labelBottom: 'Downloads' },
    { value: '+5', labelTop: 'Professional', labelBottom: 'Roles' },
    { value: '8.392', labelTop: 'CGPA', labelBottom: 'Out of 10' },
  ] as Stat[],

  socialLinks: [
    { label: 'GitHub', url: '#', icon: 'github', hoverColor: '#181717' },
    { label: 'LinkedIn', url: '#', icon: 'linkedin', hoverColor: '#0A66C2' },
  ] as SocialLink[],

  emails: [
    { label: 'Email', address: 'samrawitguangulb@gmail.com' },
  ] as Email[],

  navLinks: [
    { id: 'section-0', label: 'Home', icon: 'home' },
    { id: 'section-1', label: 'Projects', icon: 'projects' },
    { id: 'section-2', label: 'Experience', icon: 'experience' },
    { id: 'section-3', label: 'Education', icon: 'education' },
    { id: 'section-4', label: 'Publications', icon: 'publications' },
    { id: 'section-5', label: 'Skills', icon: 'skills' },
    { id: 'section-6', label: 'Contact', icon: 'contact' },
  ] as NavLink[],

  projects: [
    {
      title: 'Scriptify',
      subtitle: 'Amharic Image-to-Text Transcriber',
      description: "Built a platform using Google's Cloud Vision API to transcribe Amharic text from images, with editable output and document export as DOC or PDF.",
      image: assetUrl('assets/samrawit-profile.png'),
      link: '#',
      tags: ['React', 'Express JS', 'Google Cloud Vision'],
    },
    {
      title: 'Weapon Detection',
      subtitle: 'Convolutional Neural Network',
      description: 'Developed and trained a deep learning model based on convolutional neural networks for weapon detection from images.',
      image: assetUrl('assets/samrawit-profile.png'),
      link: '#',
      tags: ['Python', 'CNN', 'Deep Learning'],
    },
    {
      title: 'Real Estate Mobile Application',
      subtitle: 'MEBA Marketing Solutions',
      description: 'Developed an end-to-end real estate application with a consistent, brand-aligned interface, delivered for board approval and downloaded by over 100 users.',
      image: assetUrl('assets/samrawit-profile.png'),
      link: '#',
      tags: ['React Native', 'Node.js', 'PostgreSQL'],
    },
  ] as Project[],

  experience: [
    {
      company: 'Novware Systems',
      role: 'Founder',
      period: 'Present',
      link: '#',
      bullets: [
        'Founded and lead a software development venture.',
        'Deliver websites, mobile applications, and custom digital solutions for businesses.',
      ],
    },
    {
      company: 'Senper Constructions',
      role: 'WordPress Developer',
      period: 'Jan 2026',
      link: '#',
      bullets: [
        'Developed and customized a responsive WordPress website.',
        'Focused on performance, usability, and modern design.',
      ],
    },
    {
      company: 'MEBA Marketing Solutions',
      role: 'Mobile Application Developer',
      period: 'Jan 2025 - Jun 2025',
      link: '#',
      bullets: [
        'Developed an end-to-end real estate application downloaded by over 100 users.',
        'Designed consistent UI and delivered design specs for board approval.',
        'Built with React Native, Node.js, and PostgreSQL.',
      ],
    },
    {
      company: 'MEBA Marketing Solutions',
      role: 'Mobile Application Maintenance',
      period: 'Jan 2025 - Jun 2025',
      link: '#',
      bullets: [
        'Fixed compliance issues for Play Store policy updates.',
        'Pushed updates to improve UX based on user feedback.',
      ],
    },
  ] as ExperienceItem[],

  otherExperience: [
    { company: 'MarCom Media Services International', role: 'Full-stack Development Intern', period: 'Mar - Apr 2024' },
    { company: 'MEBA Marketing Solutions', role: 'Web Developer', period: 'Jun - Aug 2023' },
    { company: 'Federation of International Students Association - Bangalore', role: 'Executive Member & Ethiopia Representative', period: 'Volunteering & Leadership' },
  ] as OtherExperienceItem[],

  education: [
    {
      school: 'Jain (Deemed-to-be) University',
      degree: 'Computer Science and Engineering',
      period: '2021 - Jul 2025',
      highlight: 'CGPA: 8.392/10',
    },
    {
      school: 'ALX Africa',
      degree: 'Software Engineering - Back-End Specialization',
      period: 'Feb 2025',
      highlight: 'Completed a rigorous 12-month program requiring 70 hours per week.',
    },
  ] as EducationItem[],

  publications: [
    {
      title: 'Adaptive and Fair Job Recommendation System Using Skill Evolution and Bias Mitigation Techniques',
      status: 'published',
      type: 'Publication',
      description: 'A hybrid job recommendation system combining dynamic skill evolution tracking with bias mitigation to improve matching precision and fairness.',
    },
    {
      title: 'AI-Driven Continuous IT Auditing: Transforming Risk Assurance in Cloud and PaaS Environments',
      status: 'in-progress',
      type: 'Ongoing Research',
      description: 'An AI-driven continuous auditing framework integrating machine learning, predictive analytics, and NLP for real-time risk assurance.',
    },
    {
      title: 'Literature review of the Use of AI in Stablecoin Risk Assessment and Compliance Auditing',
      status: 'in-progress',
      type: 'Ongoing Literature Review',
      description: 'Examines how AI can strengthen stablecoin risk assessment and compliance auditing.',
    },
  ] as Publication[],

  blogs: [] as BlogPost[],

  skills: [
    { name: 'C', category: 'Languages' },
    { name: 'JavaScript', category: 'Languages' },
    { name: 'Python', category: 'Languages' },
    { name: 'SQL', category: 'Languages' },
    { name: 'React', category: 'Frontend' },
    { name: 'React Native', category: 'Frontend' },
    { name: 'Angular', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Express JS', category: 'Backend' },
    { name: 'MySQL', category: 'Database' },
    { name: 'PostgreSQL', category: 'Backend' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'Git', category: 'DevOps' },
    { name: 'GitHub', category: 'DevOps' },
    { name: 'Betty Documentation Style', category: 'Tools' },
    { name: 'Pycodestyle', category: 'Tools' },
  ] as Skill[],

  skillsInitialCount: 12,

  contactSubjects: [
    'Full-time Opportunity',
    'Internship',
    'Research Collaboration',
    'Freelance Project',
    'Just Saying Hi',
  ],

  footerYear: '2026',
  footerLocation: 'Built in Addis Ababa',
};
