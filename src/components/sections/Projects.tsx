import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Lock, Cloud, Activity, Wallet, FileSearch, Leaf, Plane, Shield, Server, Layers, GraduationCap, Coffee } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    title: 'Incrypt',
    date: 'Mar 2026',
    category: 'Backend / CloudOps',
    tags: ['Spring Boot', 'Spring Security', 'JWT', 'OAuth2', 'Beanstalk', 'RDS', 'ALB'],
    description: 'Scalable, secure Spring Boot notes app with stateless JWT authentication, BCrypt hashing, CSRF protection, and MFA; deployed on AWS Elastic Beanstalk and RDS for high availability.',
    github: 'https://github.com/BenGJ10/Incrypt',
    live: 'http://incrypt-frontend.s3-website.ap-south-1.amazonaws.com/',
    color: 'from-emerald-400 to-teal-500',
    icon: Lock
  },
  {
    id: 2,
    title: 'TaskFlow Serverless',
    date: 'Feb 2026',
    category: 'Backend / CloudOps',
    tags: ['Python', 'AWS SAM', 'Lambda', 'API Gateway', 'DynamoDB', 'Cognito'],
    description: 'Fully serverless task management application built AWS Lambda, API Gateway, and DynamoDB, with secure authentication via Cognito, eliminating server maintenance while ensuring scalability.',
    github: 'https://github.com/BenGJ10/TaskFlow-Lambda-Serverless',
    live: '#',
    color: 'from-blue-400 to-cyan-500',
    icon: Cloud
  },
  {
    id: 3,
    title: 'HealthLetter AI',
    date: 'Sep 2025',
    category: 'AI & ML',
    tags: ['Agentic AI', 'SaaS', 'FastAPI', 'Next.js', 'OpenAI'],
    description: 'A SaaS platform empowering healthcare professionals with AI-driven tools. Transforms raw consultation notes into structured clinical summaries, care plans, and patient emails using OpenAI GPT-5.',
    github: 'https://github.com/BenGJ10/Healthcare-Consultation-Agent',
    live: '#',
    color: 'from-emerald-400 to-teal-500',
    icon: Activity
  },
  {
    id: 4,
    title: 'Smart Expense Tracker',
    date: 'Aug 2025',
    category: 'Backend / CloudOps',
    tags: ['Java', 'JavaFX', 'MySQL', 'JDBC', 'MVC', 'Maven'],
    description: 'Desktop finance manager built with JavaFX (MVC), featuring income, expense, and budget modules, a real-time dashboard, and a normalized MySQL database with JDBC and Maven.',
    github: 'https://github.com/BenGJ10/Smart-Expense-Tracker',
    live: '#',
    color: 'from-purple-400 to-indigo-500',
    icon: Wallet
  },
  {
    id: 5,
    title: 'Job Description RAG Pipeline',
    date: 'Aug 2025',
    category: 'AI & ML',
    tags: ['Python', 'FastAPI', 'NLP', 'RAG', 'ChromaDB', 'Gemini'],
    description: 'Modular backend for automated resume-to-job description matching using semantic embeddings, skill extraction, and RAG. Integrates Google Gemini for semantic evaluation and skill extraction.',
    github: 'https://github.com/BenGJ10/',
    live: 'https://github.com/BenGJ10/Contextual-Job-Description-Matcher',
    color: 'from-blue-400 to-cyan-500',
    icon: FileSearch
  },
  {
    id: 6,
    title: 'Plant Disease Detection',
    date: 'Aug 2025',
    category: 'AI & ML',
    tags: ['Deep Learning', 'CNN', 'Python'],
    description: 'Built a Convolutional Neural Network (CNN) for early detection of plant diseases from leaf images. Features data preprocessing, dropout/dense layers, and achieved 85%+ test accuracy.',
    github: 'https://github.com/BenGJ10/Plant-Disease-Detection-using-CNN',
    live: '#',
    color: 'from-purple-400 to-indigo-500',
    icon: Leaf
  },
  {
    id: 7,
    title: 'Visa Prediction System',
    date: 'Aug 2025',
    category: 'AI & ML',
    tags: ['MLOps', 'S3', 'ECR', 'EC2', 'Docker', 'Flask'],
    description: 'End-to-end ML system to predict US visa approval outcomes. Features full ETL pipeline, data drift detection with Evidently, and containerized deployment with GitHub Actions.',
    github: 'https://github.com/BenGJ10/US-Visa-Approval-Prediction-MLOps',
    live: '#',
    color: 'from-orange-400 to-red-500',
    icon: Plane
  },
  {
    id: 8,
    title: 'Network Security System',
    date: 'Jun 2025',
    category: 'AI & ML',
    tags: ['MLOps', 'S3', 'ECR', 'EC2', 'Docker', 'Flask'],
    description: 'URL security analysis tool to detect phishing and malicious links. Features complete ETL pipeline with KNN imputation, model training with various ML models, and CI/CD deployment.',
    github: 'https://github.com/BenGJ10/Network-Security-System-MLOps',
    live: '#',
    color: 'from-pink-400 to-rose-500',
    icon: Shield
  },
  {
    id: 9,
    title: 'Backend Systems Mastery',
    date: 'Continuous',
    category: 'Digital Content',
    tags: ['Git', 'Linux', 'Docker', 'Jenkins', 'Backend Fundamentals'],
    description: 'A repository containing all essential backend engineering tools, concepts, and hands-on resources for mastering backend dev.',
    github: 'https://github.com/BenGJ10/Backend-Systems-Mastery',
    live: '#',
    color: 'from-slate-600 to-slate-800',
    icon: Server
  },
  {
    id: 10,
    title: 'System Design Principles',
    date: 'Continuous',
    category: 'Digital Content',
    tags: ['System Design', 'Low Level Design', 'High Level Design'],
    description: 'Comprehensive notes covering Low Level Design and High Level Design concepts.',
    github: 'https://github.com/BenGJ10/System-Design-Principles',
    live: '#',
    color: 'from-indigo-500 to-purple-600',
    icon: Layers
  },
  {
    id: 11,
    title: 'Placement Preparation',
    date: 'Continuous',
    category: 'Digital Content',
    tags: ['DBMS', 'Operating System', 'DSA', 'System Design', 'Computer Networks'],
    description: 'A comprehensive guide containing notes regarding core CS subjects to ace technical interviews for CS roles.',
    github: 'https://github.com/BenGJ10/Placement-Preparation',
    live: '#',
    color: 'from-teal-600 to-cyan-700',
    icon: GraduationCap
  },
  {
    id: 12,
    title: 'Java Backend Mastery',
    date: 'Continuous',
    category: 'Digital Content',
    tags: ['Spring Boot', 'JDBC', 'Multithreading', 'Spring Security', 'JPA', 'Spring MVC'],
    description: 'Refurbishing my Java skills in-order to master Java Spring Boot and Backend Systems.',
    github: 'https://github.com/BenGJ10/Java-Backend-Mastery',
    live: '#',
    color: 'from-amber-500 to-orange-600',
    icon: Coffee
  }
];

const CATEGORIES = ['All', 'Backend / CloudOps', 'AI & ML', 'Digital Content'];

export const Projects = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = PROJECTS.filter(p =>
    filter === 'All' ? p.category !== 'Digital Content' : p.category === filter
  );

  return (
    <section id="projects" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 inline-block">
            Featured Projects
          </h2>
          <div className="h-1.5 w-24 bg-teal-500 mx-auto rounded-full mt-2"></div>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${filter === cat
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20 -translate-y-0.5'
                : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200 hover:border-slate-300'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="group glass-card rounded-2xl flex flex-col h-full bg-white border border-slate-100 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-500"
              >
                <div className={`h-2.5 w-full bg-gradient-to-r rounded-t-2xl ${project.color}`} />
                <div className="p-6 sm:p-8 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-5">
                    <div className={`p-3.5 rounded-xl bg-gradient-to-br ${project.color} text-white shadow-lg`}>
                      <project.icon size={24} />
                    </div>
                    <span className="text-xs font-bold px-3 py-1.5 bg-slate-100 text-slate-600 rounded-full border border-slate-200">
                      {project.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-semibold text-teal-700 bg-teal-50 px-3 py-1.5 rounded-md border border-teal-100/50">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-auto pt-5 border-t border-slate-100">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-sm font-bold text-slate-600 hover:text-teal-600 transition-colors"
                    >
                      <Github size={18} className="mr-2" /> View Code
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
