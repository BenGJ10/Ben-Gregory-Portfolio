import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote: "Ben consistently demonstrates a rare combination of strong theoretical foundations and practical engineering skills. His backend projects show genuine production thinking.",
    name: "Professor / Mentor",
    role: "Lovely Professional University"
  },
  {
    quote: "Working with Ben on cloud projects was impressive — he has a solid grasp of AWS architecture and writes clean, maintainable code.",
    name: "Peer / Team Member",
    role: "Fellow Developer"
  }
];

export const Testimonials = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            What People Say
          </h2>
          <div className="h-1.5 w-24 bg-cyan-500 mx-auto rounded-full mt-2"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-slate-50 p-8 rounded-3xl relative border border-slate-100 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-500/5 transition-all hover:-translate-y-1"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-teal-500/10 -z-0 rotate-180" />
              
              <p className="text-slate-600 text-lg leading-relaxed italic mb-8 relative z-10">
                "{t.quote}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-md border-2 border-white">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h5 className="font-bold text-slate-900">{t.name}</h5>
                  <p className="text-sm text-teal-600 font-medium">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
