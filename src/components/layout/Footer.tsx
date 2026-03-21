import { Github, Linkedin, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t-4 border-teal-500">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-fira text-xl font-bold text-white mb-4">Ben Gregory John</h3>
          <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
            Backend Systems Engineer & CloudOps Architect. Building scalable, production-grade systems bridging software engineering and cloud operations.
          </p>
          <div className="flex space-x-4">
            <a href="https://github.com/BenGJ10" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-800 rounded-full hover:bg-teal-500 hover:text-white transition-all hover:-translate-y-1">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/bengj10" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-800 rounded-full hover:bg-teal-500 hover:text-white transition-all hover:-translate-y-1">
              <Linkedin size={20} />
            </a>
            <a href="mailto:bengregoryjohn2005@gmail.com" className="p-2.5 bg-slate-800 rounded-full hover:bg-teal-500 hover:text-white transition-all hover:-translate-y-1">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-lg">Quick Links</h4>
          <ul className="space-y-3">
            {['About', 'Skills', 'Projects', 'Certifications', 'Education'].map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center before:content-[''] before:w-1.5 before:h-1.5 before:bg-teal-500 before:rounded-full before:mr-2 before:opacity-0 hover:before:opacity-100 before:transition-opacity">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-lg">Let's Connect</h4>
          <p className="text-slate-400 mb-6 leading-relaxed">
            Currently open to new opportunities in Backend Engineering and Cloud Architecture. My inbox is always open.
          </p>
          <a href="mailto:bengregoryjohn2005@gmail.com" className="inline-block border-2 border-teal-500 text-teal-400 px-6 py-2.5 rounded-lg font-medium hover:bg-teal-500 hover:text-white transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal-500/20">
            Say Hello &rarr;
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© {new Date().getFullYear()} Ben Gregory John. All rights reserved.</p>
        <p className="flex items-center gap-1.5 font-medium">
          Engineered by <span className="text-cyan-400 animate-[pulse_2s_ease-in-out_infinite] tracking-wide font-bold drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">Antigravity</span>
        </p>
      </div>
    </footer>
  );
};
