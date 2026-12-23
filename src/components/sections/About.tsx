import { PROFILE } from '../../data/profile';
import { motion } from 'framer-motion';
import { Reveal } from '../ui/Reveal';
import { reveal } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';

export const About = () => (
  <section id="about" className="container-page py-20 md:py-28">
    <SectionHeader index="01" label="About" title={<>Engineering for <em>reliability</em>, not just features.</>} />
    <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
      <Reveal className="space-y-5 text-[17px] leading-[1.75] text-ink-soft md:col-span-7">
        {PROFILE.about.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </Reveal>
      <div className="md:col-span-4 md:col-start-9">
        <p className="label mb-4">Focus</p>
        <ol>
          {PROFILE.focus.map((f, i) => (
            <motion.li key={f.title} {...reveal(i * 0.08)} className="grid grid-cols-[28px_1fr] gap-2 border-t border-rule py-4 last:border-b">
                <span className="font-mono text-[11px] text-forest">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-serif text-[22px] leading-tight text-ink">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{f.body}</p>
                </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);
