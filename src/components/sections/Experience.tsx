import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCE } from '../../data/experience';
import { reveal } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';
import { StatusDot } from '../ui/StatusDot';

export const Experience = () => (
  <section id="experience" className="container-page py-20 md:py-28">
    <SectionHeader index="02" label="Experience" title="Where I work" />
    <ol>
      {EXPERIENCE.map((job, i) => (
        <motion.li
          key={job.company}
          {...reveal(i * 0.08)}
          className="grid grid-cols-1 gap-6 border-b border-rule pb-10 md:grid-cols-12 md:gap-10"
        >
          <div className="md:col-span-3">
            <p className="label flex items-center gap-2.5">
              {job.status && <StatusDot />}
              {job.period}
            </p>
            {job.location && <p className="mt-1 text-sm text-muted">{job.location}</p>}
          </div>

          <div className="md:col-span-6">
            <h3 className="font-serif text-3xl leading-tight text-ink">
              {job.role}
              {job.title && <span className="text-muted">, {job.title}</span>}
            </h3>
            <a
              href={job.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-1 inline-flex items-center gap-1 text-[15px] text-forest"
            >
              {job.company}
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-ink-soft">{job.summary}</p>
            {job.stack && (
              <p className="mt-4 font-mono text-[11.5px] text-muted">{job.stack.join('  ·  ')}</p>
            )}
          </div>

          {job.logo && (
            <div className="flex items-start md:col-span-3 md:justify-end">
              <a
                href={job.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${job.company} website`}
                className="rounded-md border border-rule bg-surface px-5 py-4 transition-colors duration-300 hover:border-rule-strong"
              >
                <img src={job.logo} alt={job.company} className="h-7 w-auto" />
              </a>
            </div>
          )}
        </motion.li>
      ))}
    </ol>
  </section>
);
