import * as I from '../assets/icons/brands';
import type { BrandIcon } from '../assets/icons/brands';

/**
 * Projects shown in the "Work" section.
 * Each project carries an architecture spec that <ProjectDiagram> draws as an icon-based SVG
 * (brand / AWS service logos on tiles, left-to-right flow), so every card shares one visual format.
 * Summaries are adapted from each repo's README.
 */

/** Neutral outline icons for things that have no brand logo (drawn with lucide). */
export type GenericIcon = 'users' | 'browser' | 'globe' | 'container' | 'file' | 'scan' | 'mail' | 'layers' | 'shield' | 'monitor';

export type DiagramNode = {
  label: string;
  sub?: string;
  icon: BrandIcon | GenericIcon;
  /** Highlight the core component. */
  accent?: boolean;
};

export type DiagramColumn = { title: string; nodes: DiagramNode[] };

export type Diagram = {
  /** 4–5 columns, at most 3 nodes per column. */
  columns: DiagramColumn[];
  /** Dashed boundary drawn around a range of columns, e.g. the AWS account. */
  boundary?: { from: number; to: number; label: string; icon?: BrandIcon };
  /** Mono caption along the bottom edge (IaC, CI/CD, observability). */
  footnote?: string;
};

export type ProjectCategory = 'backend' | 'ai';

export type Project = {
  slug: string;
  title: string;
  date: string;
  status?: 'Live' | 'In development';
  category: ProjectCategory;
  summary: string;
  stack: string[];
  /** Omit for private repositories. */
  repo?: string;
  live?: string;
  diagram: Diagram;
};

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'backend', label: 'Backend & Cloud' },
  { id: 'ai', label: 'AI & MLOps' },
];

const gh = (repo: string) => `https://github.com/BenGJ10/${repo}`;
const AWS = { label: 'AWS', icon: I.amazonaws };

export const PROJECTS: Project[] = [
  // ───────────────────────────── Backend & Cloud
  {
    slug: 'agora',
    title: 'Agora',
    date: 'Dec 2026',
    status: 'In development',
    category: 'backend',
    summary:
      'An event management and ticketing platform for clubs, conferences and community events. It’s designed around three guarantees: no oversold seats (one atomic update in PostgreSQL), no double charges (idempotency keys and de-duplicated Razorpay webhooks), and no stuck seats (10-minute holds that expire automatically).',
    stack: ['Java 25', 'Spring Boot 4', 'Spring Modulith', 'PostgreSQL', 'Redis', 'Razorpay', 'React', 'Amazon EKS', 'Terraform'],
    diagram: {
      columns: [
        { title: 'Users', nodes: [{ label: 'Attendees', sub: 'organisers · staff', icon: 'users' }] },
        {
          title: 'Edge',
          nodes: [
            { label: 'React SPA', sub: 'S3 + CloudFront', icon: I.react },
            { label: 'Load balancer', sub: 'HTTPS /api/v1', icon: I.awselasticloadbalancing },
          ],
        },
        {
          title: 'Service',
          nodes: [
            { label: 'Agora API', sub: 'modular monolith', icon: I.springboot, accent: true },
            { label: 'Amazon EKS', sub: 'pods · helm', icon: I.amazoneks },
          ],
        },
        {
          title: 'Data & services',
          nodes: [
            { label: 'PostgreSQL', sub: 'Amazon RDS', icon: I.postgresql },
            { label: 'Redis', sub: 'ElastiCache', icon: I.redis },
            { label: 'Amazon SES', sub: 'email via outbox', icon: I.amazonsimpleemailservice },
          ],
        },
      ],
      boundary: { from: 1, to: 3, ...AWS },
      footnote: 'razorpay payments · terraform · codepipeline · prometheus + grafana',
    },
  },
  {
    slug: 'hirers',
    title: 'Hirers',
    date: 'Oct 2026',
    category: 'backend',
    summary:
      'A job portal and recruitment platform with role-based access, stateless JWT auth and CSRF protection. Resumes are stored in a private S3 bucket and data in MySQL on RDS. Mail is sent through SES, and Actuator and CloudWatch provide observability.',
    stack: ['Spring Boot', 'Spring Security', 'JWT', 'MySQL · RDS', 'S3', 'SES', 'Docker', 'CloudWatch'],
    repo: gh('Hirers'),
    diagram: {
      columns: [
        {
          title: 'Clients',
          nodes: [
            { label: 'Web app', sub: 'React SPA', icon: I.react },
            { label: 'API clients', sub: 'Postman · Swagger', icon: I.postman },
          ],
        },
        {
          title: 'Edge',
          nodes: [
            { label: 'Route 53', sub: 'DNS · TLS', icon: I.amazonroute53 },
            { label: 'API Gateway', sub: 'routing · throttle', icon: I.amazonapigateway },
            { label: 'Load balancer', sub: 'ALB', icon: I.awselasticloadbalancing },
          ],
        },
        {
          title: 'Backend',
          nodes: [
            { label: 'Spring Security', sub: 'JWT · OAuth2 · RBAC', icon: I.springsecurity },
            { label: 'Spring Boot API', sub: 'Java 25 · Boot 4', icon: I.springboot, accent: true },
          ],
        },
        {
          title: 'Data & cloud',
          nodes: [
            { label: 'Amazon RDS', sub: 'MySQL', icon: I.amazonrds },
            { label: 'Amazon S3', sub: 'resumes · photos', icon: I.amazons3 },
            { label: 'Amazon SES', sub: 'OTP · mail', icon: I.amazonsimpleemailservice },
          ],
        },
      ],
      boundary: { from: 1, to: 3, ...AWS },
      footnote: 'docker multi-stage · actuator + cloudwatch · caffeine cache',
    },
  },
  {
    slug: 'savora',
    title: 'Savora',
    date: 'Aug 2026',
    status: 'In development',
    category: 'backend',
    summary:
      'A full-stack food ordering platform built with Spring Boot and React. Users browse restaurants, explore menus, manage a cart and place orders. The backend is clean and layered, with JWT security, and is designed to run on AWS.',
    stack: ['Spring Boot', 'Spring Security', 'React', 'PostgreSQL', 'Redis', 'AWS'],
    repo: gh('Savora'),
    diagram: {
      columns: [
        { title: 'Client', nodes: [{ label: 'React frontend', sub: 'menus · cart', icon: I.react }] },
        {
          title: 'Edge',
          nodes: [
            { label: 'Route 53', sub: 'DNS', icon: I.amazonroute53 },
            { label: 'API Gateway', sub: 'REST requests', icon: I.amazonapigateway },
            { label: 'Load balancer', sub: 'ALB', icon: I.awselasticloadbalancing },
          ],
        },
        {
          title: 'Backend',
          nodes: [
            { label: 'Spring Security', sub: 'JWT · RBAC', icon: I.springsecurity },
            { label: 'Spring Boot', sub: 'orders · cart', icon: I.springboot, accent: true },
          ],
        },
        {
          title: 'Data',
          nodes: [
            { label: 'PostgreSQL', sub: 'Amazon RDS', icon: I.postgresql },
            { label: 'Redis', sub: 'ElastiCache', icon: I.redis },
            { label: 'Amazon S3', sub: 'images', icon: I.amazons3 },
          ],
        },
      ],
      boundary: { from: 1, to: 3, ...AWS },
      footnote: 'clean, layered architecture · ses email · cloudwatch logs',
    },
  },
  {
    slug: 'tracelink',
    title: 'TraceLink',
    date: 'May 2026',
    category: 'backend',
    summary:
      'A cloud-native URL management and analytics platform with a Spring Boot 4 backend and a React 19 frontend. It supports both JWT and API-key auth, real-time click and device analytics, and is deployed to Amazon EKS with Terraform.',
    stack: ['Spring Boot', 'React', 'Kubernetes', 'Amazon EKS', 'Terraform', 'Docker', 'RDS'],
    repo: gh('TraceLink'),
    diagram: {
      columns: [
        { title: 'Users', nodes: [{ label: 'Users', sub: 'links · analytics', icon: 'users' }] },
        {
          title: 'Edge',
          nodes: [
            { label: 'React 19', sub: 'S3 + CloudFront', icon: I.react },
            { label: 'Load balancer', sub: 'NLB', icon: I.awselasticloadbalancing },
          ],
        },
        {
          title: 'Cluster',
          nodes: [
            { label: 'Spring Boot pods', sub: 'dev · staging · prod', icon: I.springboot, accent: true },
            { label: 'Amazon EKS', sub: 'HPA · autoscaler', icon: I.amazoneks },
          ],
        },
        { title: 'Data', nodes: [{ label: 'Amazon RDS', sub: 'MySQL 8 · private', icon: I.amazonrds }] },
      ],
      boundary: { from: 1, to: 3, ...AWS },
      footnote: 'iac · terraform (rds · ecr · eks · node group · oidc)',
    },
  },
  {
    slug: 'incrypt',
    title: 'Incrypt',
    date: 'Mar 2026',
    category: 'backend',
    summary:
      'A secure full-stack notes manager in Java. It uses stateless JWT auth, BCrypt hashing, CSRF protection, MFA and per-user data isolation, and is deployed on AWS Elastic Beanstalk, RDS and S3.',
    stack: ['Spring Boot', 'Spring Security', 'JWT', 'OAuth2', 'Elastic Beanstalk', 'RDS', 'ALB'],
    repo: gh('Incrypt'),
    diagram: {
      columns: [
        { title: 'Client', nodes: [{ label: 'React', sub: 'S3 static site', icon: I.react }] },
        { title: 'Edge', nodes: [{ label: 'Load balancer', sub: 'ALB', icon: I.awselasticloadbalancing }] },
        {
          title: 'Service',
          nodes: [
            { label: 'Spring Boot', sub: 'Elastic Beanstalk', icon: I.springboot, accent: true },
            { label: 'Spring Security', sub: 'OAuth2 · MFA', icon: I.springsecurity },
          ],
        },
        { title: 'Data', nodes: [{ label: 'Amazon RDS', sub: 'MySQL', icon: I.amazonrds }] },
      ],
      boundary: { from: 0, to: 3, label: 'AWS ap-south-1', icon: I.amazonaws },
      footnote: 'stateless jwt · bcrypt · csrf · user-scoped data isolation',
    },
  },
  {
    slug: 'smart-expense-tracker',
    title: 'Smart Expense Tracker',
    date: 'Aug 2025',
    category: 'backend',
    summary:
      'A desktop finance manager built with JavaFX in an MVC structure. It has income, expense and budget modules, a real-time dashboard, and a normalised MySQL schema accessed through JDBC.',
    stack: ['Java', 'JavaFX', 'MySQL', 'JDBC', 'MVC', 'Maven'],
    repo: gh('Smart-Expense-Tracker'),
    diagram: {
      columns: [
        { title: 'View', nodes: [{ label: 'JavaFX UI', sub: 'dashboard', icon: 'monitor' }] },
        { title: 'Controller', nodes: [{ label: 'Controllers', sub: 'MVC · Java', icon: I.openjdk, accent: true }] },
        { title: 'Access', nodes: [{ label: 'DAO layer', sub: 'JDBC', icon: 'layers' }] },
        { title: 'Data', nodes: [{ label: 'MySQL', sub: 'normalised schema', icon: I.mysql }] },
      ],
      footnote: 'income · expenses · budgets · built with maven',
    },
  },

  // ───────────────────────────── AI & MLOps
  {
    slug: 'digital-twin',
    title: 'Digital Twin',
    date: 'Oct 2025',
    category: 'ai',
    summary:
      'A personalised AI chatbot that mirrors its owner’s personality. It runs fully serverless: FastAPI on Lambda behind API Gateway, a Next.js frontend on CloudFront, and conversation memory stored in S3, all provisioned with Terraform.',
    stack: ['FastAPI', 'AWS Lambda', 'API Gateway', 'Next.js', 'OpenAI', 'Terraform'],
    repo: gh('Digital-Twin'),
    diagram: {
      columns: [
        { title: 'Client', nodes: [{ label: 'Next.js', sub: 'S3 + CloudFront', icon: I.nextdotjs }] },
        { title: 'Edge', nodes: [{ label: 'API Gateway', sub: 'CORS · throttling', icon: I.amazonapigateway }] },
        { title: 'Compute', nodes: [{ label: 'FastAPI', sub: 'on AWS Lambda', icon: I.awslambda, accent: true }] },
        {
          title: 'State',
          nodes: [
            { label: 'OpenAI GPT', sub: 'persona prompt', icon: I.openai },
            { label: 'Amazon S3', sub: 'session memory', icon: I.amazons3 },
          ],
        },
      ],
      boundary: { from: 0, to: 3, ...AWS },
      footnote: 'iac · terraform · route 53 + acm for https',
    },
  },
  {
    slug: 'code-analyzer-agent',
    title: 'Code Analyzer Agent',
    date: 'Nov 2025',
    category: 'ai',
    summary:
      'An AI-powered analyser for Python code. It combines OpenAI models with Semgrep static analysis to flag security vulnerabilities and quality issues, and is containerised and deployed on Azure Container Apps.',
    stack: ['FastAPI', 'Next.js', 'OpenAI', 'Semgrep', 'Docker', 'Terraform', 'Azure'],
    repo: gh('Code-Analyzer-Agent'),
    diagram: {
      columns: [
        { title: 'Client', nodes: [{ label: 'Next.js UI', sub: 'paste · upload', icon: I.nextdotjs }] },
        { title: 'API', nodes: [{ label: 'FastAPI', sub: 'analysis jobs', icon: I.fastapi, accent: true }] },
        {
          title: 'Analysis',
          nodes: [
            { label: 'OpenAI model', sub: 'contextual review', icon: I.openai },
            { label: 'Semgrep', sub: 'static rules', icon: 'scan' },
          ],
        },
        { title: 'Output', nodes: [{ label: 'Findings', sub: 'severity · fixes', icon: 'shield' }] },
      ],
      boundary: { from: 0, to: 3, label: 'Azure Container Apps', icon: I.microsoftazure },
      footnote: 'docker · terraform',
    },
  },
  {
    slug: 'healthletter',
    title: 'HealthLetter',
    date: 'Sep 2025',
    category: 'ai',
    summary:
      'A consultation assistant for doctors. It turns raw visit notes into professional summaries, actionable care plans and patient-friendly emails, streamed in real time over server-sent events.',
    stack: ['Next.js', 'FastAPI', 'OpenAI', 'SSE', 'Clerk', 'Vercel'],
    repo: gh('Healthcare-Consultation-Agent'),
    diagram: {
      columns: [
        { title: 'Client', nodes: [{ label: 'Next.js', sub: 'consultation form', icon: I.nextdotjs }] },
        { title: 'Auth', nodes: [{ label: 'Clerk', sub: 'sign-in · sessions', icon: I.clerk }] },
        { title: 'API', nodes: [{ label: 'FastAPI', sub: 'SSE streaming', icon: I.fastapi, accent: true }] },
        { title: 'Model', nodes: [{ label: 'OpenAI GPT', sub: 'structured prompts', icon: I.openai }] },
        {
          title: 'Output',
          nodes: [
            { label: 'Summary', sub: 'for the doctor', icon: 'file' },
            { label: 'Patient email', sub: 'plain language', icon: 'mail' },
          ],
        },
      ],
      footnote: 'real-time streaming · deployed on vercel',
    },
  },
  {
    slug: 'network-security-mlops',
    title: 'Network Security MLOps',
    date: 'Jun 2025',
    category: 'ai',
    summary:
      'An end-to-end MLOps system that detects phishing URLs. ETL pipelines feed training, a FastAPI service serves batch predictions, and GitHub Actions builds images to ECR, with artifacts stored in S3.',
    stack: ['Python', 'FastAPI', 'MongoDB Atlas', 'scikit-learn', 'GitHub Actions', 'ECR', 'S3'],
    repo: gh('Network-Security-System-MLOps'),
    diagram: {
      columns: [
        { title: 'Source', nodes: [{ label: 'MongoDB Atlas', sub: 'phishing data', icon: I.mongodb }] },
        { title: 'Train', nodes: [{ label: 'ML pipeline', sub: 'ETL · RF · GBoost', icon: I.scikitlearn, accent: true }] },
        { title: 'Serve', nodes: [{ label: 'FastAPI', sub: '/train · /predict', icon: I.fastapi }] },
        { title: 'CI/CD', nodes: [{ label: 'GitHub Actions', sub: 'test · build', icon: I.githubactions }] },
        {
          title: 'AWS',
          nodes: [
            { label: 'Amazon ECR', sub: 'docker images', icon: 'container' },
            { label: 'Amazon S3', sub: 'models · artifacts', icon: I.amazons3 },
          ],
        },
      ],
      footnote: 'tracks f1 · precision · recall per run',
    },
  },
];
