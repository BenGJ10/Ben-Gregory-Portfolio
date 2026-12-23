/**
 * Public notes and learning repos. Star and fork counts are fetched live from the GitHub API
 * (see src/lib/useGitHubStats.ts). The numbers here are only a fallback, last checked Dec 2026.
 */
export type OpenSourceRepo = {
  repo: string;
  title: string;
  summary: string;
  topics: string[];
  fallbackStars: number;
  fallbackForks: number;
};

export const OPEN_SOURCE: OpenSourceRepo[] = [
  {
    repo: 'Placement-Preparation',
    title: 'Placement Preparation',
    summary: 'A complete guide to the core CS subjects for technical interviews: OOP, computer networks, DBMS, operating systems and system design.',
    topics: ['OOP', 'CN', 'DBMS', 'OS', 'System Design'],
    fallbackStars: 123,
    fallbackForks: 24,
  },
  {
    repo: 'Complete-Machine-Learning-Notes',
    title: 'Complete Machine Learning Notes',
    summary: 'Handwritten notes and learning resources covering machine learning, deep learning and large language models.',
    topics: ['ML', 'Deep Learning', 'LLMs'],
    fallbackStars: 63,
    fallbackForks: 23,
  },
  {
    repo: 'System-Design-Principles',
    title: 'System Design Principles',
    summary: 'High-level design concepts explained for beginners, with worked examples. A major revamp is in progress.',
    topics: ['HLD', 'Scalability', 'Distributed Systems'],
    fallbackStars: 22,
    fallbackForks: 2,
  },
  {
    repo: 'Java-Backend-Mastery',
    title: 'Java Backend Mastery',
    summary: 'A hands-on path to Spring Boot and backend systems: JDBC, multithreading, JPA, Spring MVC and Spring Security.',
    topics: ['Spring Boot', 'JPA', 'Concurrency'],
    fallbackStars: 9,
    fallbackForks: 0,
  },
  {
    repo: 'Backend-DevOps-Mastery',
    title: 'Backend & DevOps Mastery',
    summary: 'The essential backend engineering tools and concepts (Git, Linux, Docker, Jenkins), each with hands-on resources.',
    topics: ['Linux', 'Docker', 'Jenkins'],
    fallbackStars: 0,
    fallbackForks: 0,
  },
];

/** Fallbacks for profile-wide numbers, used if the GitHub API is unreachable or rate-limited. */
export const GITHUB_FALLBACK = { totalStars: 231, publicRepos: 69 };
