import awsDeveloper from '../assets/certs/aws-developer-associate.png';
import awsArchitect from '../assets/certs/aws-solutions-architect-associate.png';
import awsPractitioner from '../assets/certs/aws-cloud-practitioner.png';

export type Certification = {
  title: string;
  level: string;
  code: string;
  validTill: string;
  verify: string;
  badge: string;
};

export const AWS_CERTS: Certification[] = [
  {
    title: 'Solutions Architect',
    level: 'Associate',
    code: 'SAA-C03',
    validTill: 'Dec 2028',
    verify: 'https://drive.google.com/file/d/1Y9vxnJuwXrEo3BMAVtIR8sH2IX36sjT7/view?usp=drive_link',
    badge: awsArchitect,
  },
  {
    title: 'Developer',
    level: 'Associate',
    code: 'DVA-C02',
    validTill: 'Feb 2029',
    verify: 'https://drive.google.com/file/d/1PTnAtOSI5P8NOc7M9E2zzQbmtf6GYMTv/view?usp=drive_link',
    badge: awsDeveloper,
  },
  {
    title: 'Cloud Practitioner',
    level: 'Foundational',
    code: 'CLF-C02',
    validTill: 'Aug 2028',
    verify: 'https://drive.google.com/file/d/1MRCde7_ejOAy8VyXp_Q8EYM0kwjh_QUv/view?usp=drive_link',
    badge: awsPractitioner,
  },
];

export const SPECIALIZATIONS = [
  { title: 'Machine Learning Specialization', issuer: 'Stanford University' },
  { title: 'Introduction to Large Language Models', issuer: 'NPTEL' },
  { title: 'Introduction to Machine Learning', issuer: 'NPTEL', note: 'Top 5% · All India' },
];

export const LEETCODE = {
  url: 'https://leetcode.com/bengj10',
  rating: 1750,
  topPercent: 10,
  globalRank: '88,284',
  contests: 26,
  solved: '700+',
};

export type EducationItem = { degree: string; school: string; period: string; score: string };

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech, Computer Science & Engineering',
    school: 'Lovely Professional University, Phagwara, Punjab',
    period: '2023 to present',
    score: 'CGPA 8.75',
  },
  {
    degree: 'Class XII, Computer Science',
    school: 'St. John’s H.S.S. Mattom, Mavelikkara, Kerala',
    period: '2022 to 2023',
    score: '97%',
  },
  {
    degree: 'Class X',
    school: 'St. John’s H.S.S. Mattom, Mavelikkara, Kerala',
    period: '2020 to 2021',
    score: '99%',
  },
];
