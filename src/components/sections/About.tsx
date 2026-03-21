import { motion } from 'framer-motion';
import { Server, Cloud, Brain } from 'lucide-react';
import profileImg from '../../assets/bengregory.jpg';

export const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background blob */}
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 inline-block relative">
            About Me
            <span className="absolute -bottom-2 left-0 w-1/2 h-1.5 bg-teal-500 rounded-full"></span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Column - Image */}
          <motion.div
            className="md:col-span-4 flex flex-col items-center"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative w-64 h-64 md:w-full md:max-w-sm md:h-auto md:aspect-square mb-8">
              <div className="absolute inset-0 bg-teal-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
              <div className="relative w-full h-full rounded-full border-4 border-white shadow-2xl p-2 bg-white overflow-hidden group">
                {/* Profile Photo */}
                <div className="w-full h-full rounded-full bg-slate-100 overflow-hidden flex items-center justify-center relative border border-slate-200">
                  <img src={profileImg} alt="Ben Gregory John" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  {/* Subtle hover effect overlay */}
                  <div className="absolute inset-0 bg-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>

              <div className="absolute -bottom-4 right-0 bg-white px-5 py-2.5 rounded-full shadow-lg border border-slate-100 flex items-center gap-3 transform hover:-translate-y-1 transition-transform">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-sm font-semibold text-slate-700">Open to Opportunities</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Text & Cards */}
          <motion.div
            className="md:col-span-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="prose prose-lg text-slate-600 mb-10 max-w-none">
              <p className="text-lg leading-relaxed">
                A third-year B.Tech CSE student at Lovely Professional University with a strong passion for building scalable, production-ready backend systems and cloud-native applications. My core strengths lie in Backend Development, AWS Cloud Services (3x AWS Certified), System Design, and Data Structures & Algorithms, with hands-on experience designing secure, efficient, and maintainable systems.
              </p>
              <p className="text-lg leading-relaxed mt-4">
                I actively explore Cloud Architecture, DevOps practices, Distributed Systems, and scalable system design, while continuously strengthening my problem-solving skills through LeetCode and real-world projects. I am always open to connecting with professionals, mentors, and organizations where I can contribute, learn, and grow.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <HighlightCard
                icon={<Server className="w-6 h-6 text-teal-600" />}
                title="Backend Systems"
              />
              <HighlightCard
                icon={<Cloud className="w-6 h-6 text-cyan-600" />}
                title="Cloud & DevOps"
              />
              <HighlightCard
                icon={<Brain className="w-6 h-6 text-purple-600" />}
                title="ML & Data"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const HighlightCard = ({ icon, title }: { icon: React.ReactNode, title: string }) => (
  <div className="glass-card p-6 flex flex-col justify-center gap-4 group hover:bg-teal-50/50">
    <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 w-fit group-hover:scale-110 group-hover:shadow-md transition-all duration-300">
      {icon}
    </div>
    <span className="font-semibold text-slate-800">{title}</span>
  </div>
);
