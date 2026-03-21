import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, UserCircle } from 'lucide-react';

export const Education = () => {
  return (
    <section id="education" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 inline-block">
            Education Journey
          </h2>
          <div className="h-1.5 w-24 bg-teal-500 mx-auto rounded-full mt-2"></div>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-1 bg-teal-100 rounded-full"></div>

          <div className="space-y-12">
            {/* Timeline Item 1 */}
            <TimelineItem
              icon={<GraduationCap className="w-6 h-6 text-white" />}
              title="Bachelor of Technology – Computer Science & Engineering"
              subtitle="Lovely Professional University, Phagwara, Punjab"
              date="Aug 2023 – Present"
              score="CGPA: 8.66"
              isActive
            />

            <TimelineItem
              icon={<BookOpen className="w-5 h-5 text-slate-500 group-hover:text-teal-600 transition-colors" />}
              title="Intermediate (Class XII)"
              subtitle="St. John's H.S.S Mattom, Mavelikkara, Kerala"
              date="Aug 2022 – May 2023"
              score="Percentage: 97%"
            />

            {/* Timeline Item 3 */}
            <TimelineItem
              icon={<UserCircle className="w-5 h-5 text-slate-500 group-hover:text-teal-600 transition-colors" />}
              title="Matriculation (Class X)"
              subtitle="St. John's H.S.S Mattom, Mavelikkara, Kerala"
              date="Aug 2020 – May 2021"
              score="Percentage: 99%"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-16 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xl shadow-teal-500/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-bl-full -z-10" />

            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-teal-50 text-teal-600 rounded-xl">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Additional Training</h3>
            </div>

            <div className="border-l-2 border-teal-200 pl-6 ml-4">
              <h4 className="font-bold text-slate-900 text-lg">Java & MySQL: Application Development</h4>
              <p className="text-slate-500 font-medium text-sm mt-1 mb-3">Lovely Professional University | Jun 2025 – Jul 2025</p>
              <p className="text-slate-600 leading-relaxed text-sm">
                Completed end-to-end desktop app training; built 5+ CRUD applications; created Smart Expense Tracker with 6+ module MVC architecture.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const TimelineItem = ({ icon, title, subtitle, date, score, isActive = false }: any) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="relative pl-14 md:pl-20 group"
    >
      {/* Node */}
      <div className={`absolute left-0 md:left-4 top-1 w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center border-4 border-white shadow-md transition-colors ${isActive ? 'bg-teal-500 shadow-teal-500/40 shadow-lg ring-4 ring-teal-50' : 'bg-slate-200 group-hover:bg-teal-200 group-hover:scale-110'}`}>
        {isActive && (
          <span className="absolute inset-0 rounded-full border border-teal-500 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"></span>
        )}
        {icon}
      </div>

      {/* Content */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm group-hover:shadow-md transition-all hover:translate-x-1 group-hover:border-teal-200">
        <h4 className={`text-lg md:text-xl font-bold mb-1 ${isActive ? 'text-teal-600' : 'text-slate-800 group-hover:text-teal-600 transition-colors'}`}>
          {title}
        </h4>
        <p className="text-slate-600 font-medium mb-4">{subtitle}</p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
          {date && (
            <span className="text-slate-500 inline-flex items-center before:content-[''] before:w-1.5 before:h-1.5 before:bg-slate-300 before:rounded-full before:mr-2">
              {date}
            </span>
          )}
          <span className="text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-100 hover:bg-teal-500 hover:text-white transition-colors cursor-default">
            {score}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
