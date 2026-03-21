import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SKILL_CATEGORIES = [
  { id: 'languages', label: 'Languages' },
  { id: 'backend', label: 'Backend Systems' },
  { id: 'cloud', label: 'Cloud Services' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'tools', label: 'Tools' },
  { id: 'soft', label: 'Soft Skills' }
];

const SKILLS_DATA: Record<string, { name: string, iconUrl?: string }[]> = {
  languages: [
    { name: 'Java', iconUrl: 'https://skillicons.dev/icons?i=java' },
    { name: 'C++', iconUrl: 'https://skillicons.dev/icons?i=cpp' },
    { name: 'C', iconUrl: 'https://skillicons.dev/icons?i=c' },
    { name: 'Bash', iconUrl: 'https://skillicons.dev/icons?i=bash' },
    { name: 'Python', iconUrl: 'https://skillicons.dev/icons?i=py' }
  ],
  backend: [
    { name: 'Spring Boot', iconUrl: 'https://skillicons.dev/icons?i=spring' },
    { name: 'AWS', iconUrl: 'https://skillicons.dev/icons?i=aws' },
    { name: 'Hibernate', iconUrl: 'https://skillicons.dev/icons?i=hibernate' },
    { name: 'MySQL', iconUrl: 'https://skillicons.dev/icons?i=mysql' },
    { name: 'PostgreSQL', iconUrl: 'https://skillicons.dev/icons?i=postgres' },
    { name: 'Docker', iconUrl: 'https://skillicons.dev/icons?i=docker' },
    { name: 'CI/CD', iconUrl: 'https://skillicons.dev/icons?i=githubactions' },
    { name: 'Jenkins', iconUrl: 'https://skillicons.dev/icons?i=jenkins' },
    { name: 'Terraform', iconUrl: 'https://skillicons.dev/icons?i=terraform' },
  ],
  cloud: [
    { name: 'EC2', iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonec2.svg' },
    { name: 'S3', iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazons3.svg' },
    { name: 'ECS', iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonecs.svg' },
    { name: 'RDS', iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonrds.svg' },
    { name: 'DynamoDB', iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazondynamodb.svg' },
    { name: 'Lambda', iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/awslambda.svg' },
    { name: 'CloudWatch', iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazoncloudwatch.svg' },
    { name: 'IAM', iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazoniam.svg' },
    { name: 'Route 53', iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonroute53.svg' },
    { name: 'ALB', iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/awselasticloadbalancing.svg' },
  ],
  ai: [
    { name: 'Flask', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg' },
    { name: 'Scikit-Learn', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg' },
    { name: 'Pandas', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg' },
    { name: 'NumPy', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg' },
    { name: 'TensorFlow', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg' },
    { name: 'Keras', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/keras/keras-original.svg' },
    { name: 'PyTorch', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg' }
  ],
  tools: [
    { name: 'Linux', iconUrl: 'https://skillicons.dev/icons?i=linux' },
    { name: 'Git', iconUrl: 'https://skillicons.dev/icons?i=git' },
    { name: 'GitHub', iconUrl: 'https://skillicons.dev/icons?i=github' },
    { name: 'Postman', iconUrl: 'https://skillicons.dev/icons?i=postman' },
    { name: 'VS Code', iconUrl: 'https://skillicons.dev/icons?i=vscode' },
    { name: 'IntelliJ', iconUrl: 'https://skillicons.dev/icons?i=idea' },
    { name: 'Maven', iconUrl: 'https://skillicons.dev/icons?i=maven' },
  ],
  soft: [
    { name: 'Leadership' },
    { name: 'Effective Communication' },
    { name: 'Ownership & Accountability' },
    { name: 'Resilience' },
    { name: 'Adaptability' },
  ]
};

export const Skills = () => {
  const [activeTab, setActiveTab] = useState('languages');

  return (
    <section id="skills" className="py-24 bg-white relative">
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-cyan-50/50 rounded-bl-[100px] -z-10"></div>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 inline-block">
            Tech Stack & Skills
          </h2>
          <div className="h-1.5 w-24 bg-teal-500 mx-auto rounded-full mt-2"></div>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${activeTab === category.id
                ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30 -translate-y-0.5'
                : 'bg-slate-50 text-slate-600 hover:bg-teal-50 hover:text-teal-600 border border-slate-100 hover:border-teal-200'
                }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
            >
              {SKILLS_DATA[activeTab].map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="glass-card p-6 flex flex-col items-center justify-center gap-4 group bg-white border border-slate-100 hover:border-teal-200"
                >
                  {skill.iconUrl ? (
                    <img
                      src={skill.iconUrl}
                      alt={skill.name}
                      className="w-16 h-16 group-hover:scale-110 transition-transform duration-500 drop-shadow-sm"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center font-bold text-2xl mb-2 group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300 shadow-sm border border-teal-100">
                      {skill.name.charAt(0)}
                    </div>
                  )}
                  <span className="font-semibold text-slate-700 text-center text-sm">{skill.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
