import { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

const NAV_LINKS = ['About', 'Skills', 'Projects', 'Certifications', 'Education', 'Contact'];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = NAV_LINKS.map(link => link.toLowerCase());
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="font-fira text-3xl md:text-5xl font-black tracking-tighter text-slate-800 flex items-center group cursor-pointer" aria-label="Home">
          <span className="text-slate-400 font-medium tracking-normal overflow-hidden max-w-0 opacity-0 group-hover:max-w-[3rem] group-hover:opacity-100 group-hover:mr-2 transition-all duration-300 ease-out text-2xl md:text-4xl">
            ~/
          </span>
          <span className="transition-colors duration-300 group-hover:text-teal-700 drop-shadow-sm">G</span>
          <span className="text-teal-500 transition-colors duration-300 group-hover:text-cyan-500 drop-shadow-sm">J</span>
          <motion.div
            className="w-2.5 h-7 md:h-10 bg-teal-500 ml-2 shadow-sm"
            animate={{ opacity: [1, 1, 0, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <ul className="flex items-center space-x-6">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className={`text-sm font-medium transition-colors hover:text-teal-500 relative ${activeSection === link.toLowerCase() ? 'text-teal-600' : 'text-slate-600'}`}
                >
                  {link}
                  {activeSection === link.toLowerCase() && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-teal-500 rounded-full" />
                  )}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/Ben Gregory CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-5 py-2 rounded-lg font-medium hover:shadow-lg hover:shadow-teal-500/30 transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Resume</span>
            <Download size={16} />
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-slate-700 hover:text-teal-500 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-md shadow-xl transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-96 border-t border-slate-100' : 'max-h-0'}`}>
        <div className="py-4 flex flex-col items-center space-y-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`font-medium ${activeSection === link.toLowerCase() ? 'text-teal-500' : 'text-slate-600 hover:text-teal-500'}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="/Ben Gregory CV.pdf"
            target="_blank"
            className="flex items-center space-x-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-8 py-2.5 rounded-lg font-medium shadow-md shadow-teal-500/20"
          >
            <span>Download Resume</span>
            <Download size={18} />
          </a>
        </div>
      </div>
    </header>
  );
};
