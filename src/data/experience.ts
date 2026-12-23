import broadridgeLogo from '../assets/broadridge-logo.svg';

export type Experience = {
  company: string;
  companyUrl: string;
  logo?: string;
  role: string;
  title?: string;
  period: string;
  status?: string;
  location?: string;
  summary: string;
  stack?: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    company: 'Broadridge India',
    companyUrl: 'https://www.broadridge.com/',
    logo: broadridgeLogo,
    role: 'Member Technical',
    title: 'Software Developer',
    period: 'Incoming',
    status: 'Incoming',
    location: 'India',
    summary:
      'Joining Broadridge India as Member Technical (Software Developer). I’ll be building reliable, scalable enterprise software and backend systems for financial services.',
    stack: ['Java', 'Spring Boot', 'AWS'],
  },
];
