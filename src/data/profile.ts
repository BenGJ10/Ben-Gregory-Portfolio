import { github, leetcode, linkedin, type BrandIcon } from '../assets/icons/brands';
import type { PhotoStyle } from '../components/ui/PinnedPhoto';
import type { PortraitStyle } from '../components/ui/Portrait';

export const PROFILE = {
  name: 'Ben Gregory John',
  shortName: 'Ben',
  role: 'Backend & Cloud Engineer',
  location: 'Mavelikkara, Kerala, India',
  email: 'bengregoryjohn2005@gmail.com',
  resume: '/Ben Gregory CV.pdf',
  githubUser: 'BenGJ10',
  /** How the hero portrait is presented: 'pinned' | 'taped' | 'sticky' | 'clipped' | 'stacked'. */
  /** Playful prints: pinned | taped | sticky | clipped | stacked. Formal: frame | arch | circle | card | marks | block. */
  photoStyle: 'card' as PhotoStyle | PortraitStyle,
  // Hero
  eyebrow: 'Incoming Software Developer · Broadridge',
  lede:
    'Backend and cloud engineer working with Java, Spring Boot and AWS. I design services that scale cleanly, fail safely and are simple to operate.',
  // About
  about: [
    'I’m a final-year B.Tech Computer Science student at Lovely Professional University. I build production-ready backend systems and cloud-native applications. My work centres on backend development, AWS (I hold three AWS certifications), system design, and data structures and algorithms.',
    'Outside coursework I explore cloud architecture, DevOps and distributed systems, and I write open notes that thousands of students use to prepare for interviews. I’m always happy to talk with engineers, mentors and teams building reliable software.',
  ],
  focus: [
    { title: 'Backend systems', body: 'Spring Boot services with clean APIs, solid security and well-designed data models.' },
    { title: 'Cloud & DevOps', body: 'AWS, Kubernetes and Terraform, with deployments you can repeat and observe.' },
    { title: 'Applied AI', body: 'LLM agents, RAG and MLOps pipelines treated as engineering problems.' },
  ],
} as const;

export type SocialLink = { label: string; href: string; icon?: BrandIcon };

export const SOCIALS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/BenGJ10', icon: github },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/bengj10', icon: linkedin },
  { label: 'LeetCode', href: 'https://leetcode.com/bengj10', icon: leetcode },
];

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'open-source', label: 'Open source' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
] as const;
