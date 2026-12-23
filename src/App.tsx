import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { OpenSource } from './components/sections/OpenSource';
import { Skills } from './components/sections/Skills';
import { Credentials } from './components/sections/Credentials';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-grain relative min-h-screen">
        <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <OpenSource />
          <Skills />
          <Credentials />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
