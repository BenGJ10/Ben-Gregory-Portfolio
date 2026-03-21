import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import React from 'react';

export const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 -z-10 w-[800px] h-[800px] bg-teal-50 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-cyan-50 rounded-full blur-3xl opacity-50 -translate-x-1/3 translate-y-1/4" />

      <div className="max-w-4xl mx-auto px-6 w-full flex flex-col items-center text-center">

        {/* Main Content */}
        <div className="space-y-8 z-10 w-full flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight mb-4 mt-8">
              Ben <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500">Gregory John</span>
            </h1>

            <div className="h-12 md:h-16 flex items-center justify-center mt-2">
              <TypeAnimation
                sequence={[
                  'Backend Systems Engineer',
                  2000,
                  'CloudOps Architect',
                  2000,
                  '3x AWS Certified',
                  2000,
                  'Building Scalable Systems',
                  2000,
                  'Designing Reliable Infrastructure',
                  2000
                ]}
                wrapper="h2"
                speed={50}
                className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-700 font-fira"
                repeat={Infinity}
              />
            </div>

            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed mt-6 text-center">
              I design and build scalable backend systems and cloud-native infrastructure, focusing on reliability, performance, and clean engineering practices.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-4 pt-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a href="#projects" className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-8 py-3.5 rounded-lg font-medium hover:shadow-lg hover:shadow-teal-500/30 transition-all hover:-translate-y-1 flex items-center group">
              View My Work
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="#contact" className="border-2 border-slate-200 text-slate-700 px-8 py-3.5 rounded-lg font-medium hover:border-teal-500 hover:text-teal-600 hover:bg-teal-50/50 transition-all hover:-translate-y-1 flex items-center">
              Let's Connect
            </a>
          </motion.div>

          <motion.div
            className="flex items-center justify-center gap-6 pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <SocialLink href="https://github.com/BenGJ10" icon={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub" className="w-6 h-6" />} label="GitHub" delay={0} />
            <SocialLink href="https://linkedin.com/in/bengj10" icon={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg" alt="LinkedIn" className="w-6 h-6" />} label="LinkedIn" delay={0.1} />
            <SocialLink href="https://leetcode.com/bengj10" icon={<img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/leet-code.svg" alt="LeetCode" className="w-6 h-6" />} label="LeetCode" delay={0.2} />
            <SocialLink href="mailto:bengregoryjohn2005@gmail.com" icon={<img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" alt="Gmail" className="w-6 h-6" />} label="Email" delay={0.3} />
          </motion.div>
        </div>
      </div>

    </section>
  );
};

const SocialLink = ({ href, icon, label, delay = 0 }: { href: string; icon: React.ReactNode; label: string; delay?: number }) => (
  <motion.div
    animate={{ y: [0, -6, 0] }}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay }}
  >
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-50 border border-slate-100 text-slate-500 hover:text-teal-500 hover:bg-teal-50 hover:-translate-y-1 hover:shadow-lg transition-all"
    >
      {icon}
    </a>
  </motion.div>
);
