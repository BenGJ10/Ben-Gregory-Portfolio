import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { github } from '../../assets/icons/brands';
import { PROJECTS, PROJECT_CATEGORIES, type Project, type ProjectCategory } from '../../data/projects';
import { BrandIcon } from '../ui/BrandIcon';
import { ProjectDiagram } from '../ui/ProjectDiagram';
import { SectionHeader } from '../ui/SectionHeader';

import { EASE } from '../../lib/motion';

const ProjectCard = ({ project, index }: { project: Project; index: number }) => (
  <motion.article
    layout="position"
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -8% 0px' }}
    exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
    transition={{ duration: 0.55, ease: EASE, delay: (index % 2) * 0.06 }}
    className="group flex flex-col"
  >
    <figure className="overflow-hidden rounded-[6px] border border-rule bg-paper-deep transition-colors duration-300 group-hover:border-rule-strong">
      <div className="p-2 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.015]">
        <ProjectDiagram diagram={project.diagram} title={project.title} />
      </div>
    </figure>

    <div className="mt-5 flex items-baseline justify-between gap-4">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h3 className="font-serif text-[28px] leading-tight text-ink transition-colors duration-300 group-hover:text-forest">{project.title}</h3>
        {project.status && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
              project.status === 'Live' ? 'border-forest/25 bg-forest-soft text-forest' : 'border-rule bg-surface text-muted'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${project.status === 'Live' ? 'bg-forest' : 'bg-faint'}`} />
            {project.status}
          </span>
        )}
      </div>
      <span className="label shrink-0">{project.date}</span>
    </div>
    <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{project.summary}</p>
    <p className="mt-3 font-mono text-[11px] leading-relaxed text-muted">{project.stack.join('  ·  ')}</p>

    <div className="mt-4 flex items-center gap-5 text-sm">
      {project.repo ? (
        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-ink-soft hover:text-ink">
          <BrandIcon icon={github} className="h-3.5 w-3.5" />
          <span className="link">Code</span>
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 text-muted">
          <Lock size={13} aria-hidden />
          Private repository
        </span>
      )}
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-forest">
          <span className="link !text-forest">Live site</span>
          <ArrowUpRight size={14} />
        </a>
      )}
    </div>
  </motion.article>
);

export const Projects = () => {
  const [category, setCategory] = useState<ProjectCategory>('backend');
  const visible = PROJECTS.filter((p) => p.category === category);

  return (
    <section id="work" className="container-page py-20 md:py-28">
      <SectionHeader
        index="03"
        label="Selected work"
        title={<>Systems I’ve <em>designed</em> and shipped</>}
      />

      <div role="tablist" aria-label="Project category" className="mb-12 flex gap-8 border-b border-rule">
        {PROJECT_CATEGORIES.map((c) => {
          const selected = c.id === category;
          const count = PROJECTS.filter((p) => p.category === c.id).length;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={selected}
              onClick={() => setCategory(c.id)}
              className={`relative -mb-px pb-3 text-[15px] transition-colors duration-200 ${selected ? 'text-ink' : 'text-muted hover:text-ink'}`}
            >
              {c.label}
              <sup className="ml-1 font-mono text-[10px] text-faint">{String(count).padStart(2, '0')}</sup>
              {selected && <motion.span layoutId="work-tab" className="absolute inset-x-0 bottom-0 h-px bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 36 }} />}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <ProjectCard key={p.slug} project={p} index={visible.indexOf(p)} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};
