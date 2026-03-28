import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900 text-white relative flex flex-col items-center">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500 rounded-full blur-[100px] opacity-20 -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-cyan-500 rounded-full blur-[100px] opacity-20 -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let's Build Something Together
          </h2>
          <div className="h-1.5 w-24 bg-teal-500 mx-auto rounded-full mt-2"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-8"
          >
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              I'm always open to discussing system architecture, backend opportunities, or cloud engineering roles. Reach out if you'd like to connect!
            </p>

            <div className="space-y-6">
              <ContactInfo icon={<Mail />} text="bengregoryjohn2005@gmail.com" href="mailto:bengregoryjohn2005@gmail.com" />
              <ContactInfo icon={<Phone />} text="+91-8848352217" href="tel:+918848352217" />
              <ContactInfo icon={<MapPin />} text="Mavelikkara, Kerala" />

              <div className="pt-8 border-t border-slate-800 flex gap-4">
                <a href="https://github.com/BenGJ10" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800 text-slate-300 rounded-xl hover:bg-teal-500 hover:text-white transition-all hover:-translate-y-1">
                  <Github className="w-6 h-6" />
                </a>
                <a href="https://linkedin.com/in/bengj10" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800 text-slate-300 rounded-xl hover:bg-teal-500 hover:text-white transition-all hover:-translate-y-1">
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <form
              action="https://formsubmit.co/bengj1015@gmail.com"
              method="POST"
              className="bg-slate-800/50 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-slate-700 shadow-xl"
            >
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                  <input type="text" name="name" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors" placeholder="Your Name" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                  <input type="email" name="email" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors" placeholder="name@example.com" required />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-400 mb-2">Subject</label>
                <input type="text" name="_subject" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-colors" placeholder="Project Discussion" required />
              </div>
              <div className="mb-8">
                <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                <textarea rows={4} name="message" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-colors resize-none" placeholder="Your message here..." required></textarea>
              </div>

              <button type="submit" className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-teal-500/25 transition-all active:scale-[0.98] group">
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ContactInfo = ({ icon, text, href }: any) => (
  <div className="flex items-center gap-4 group">
    <div className="p-3 bg-slate-800 text-teal-400 rounded-xl group-hover:bg-teal-500 group-hover:text-white transition-colors border border-slate-700 group-hover:border-teal-400">
      {icon}
    </div>
    {href ? (
      <a href={href} className="text-slate-300 font-medium hover:text-teal-400 transition-colors text-lg">
        {text}
      </a>
    ) : (
      <span className="text-slate-300 font-medium text-lg">
        {text}
      </span>
    )}
  </div>
);
