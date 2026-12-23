import { motion } from 'framer-motion';
import { ArrowUpRight, GitFork, Star } from 'lucide-react';
import { OPEN_SOURCE } from '../../data/openSource';
import { PROFILE } from '../../data/profile';
import { repoStat, useGitHubStats } from '../../lib/useGitHubStats';
import { Reveal } from '../ui/Reveal';
import { reveal } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';

const fmt = (n: number) => n.toLocaleString('en-IN');

export const OpenSource = () => {
  const gh = useGitHubStats();
  const repos = [...OPEN_SOURCE].sort((a, b) => repoStat(gh, b.repo).stars - repoStat(gh, a.repo).stars);
  const notesForks = repos.reduce((sum, r) => sum + repoStat(gh, r.repo).forks, 0);

  return (
    <section id="open-source" className="container-page py-20 md:py-28">
      <SectionHeader
        index="04"
        label="Open source"
        title={<>Notes the community <em>uses</em></>}
        aside="Free study material I write and maintain on GitHub. Students preparing for interviews use it, star it and fork it."
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-3">
          <dl className="grid grid-cols-3 gap-6 lg:grid-cols-1 lg:gap-8">
            <div>
              <dt className="label">Stars</dt>
              <dd className="mt-2 font-serif text-5xl leading-none text-ink">{fmt(gh.totalStars)}</dd>
              <dd className="mt-1 text-[13px] text-muted">across all repos</dd>
            </div>
            <div>
              <dt className="label">Forks</dt>
              <dd className="mt-2 font-serif text-5xl leading-none text-ink">{fmt(notesForks)}</dd>
              <dd className="mt-1 text-[13px] text-muted">on these notes</dd>
            </div>
            <div>
              <dt className="label">Public repos</dt>
              <dd className="mt-2 font-serif text-5xl leading-none text-ink">{gh.publicRepos}</dd>
              <dd className="mt-1 text-[13px] text-muted">on GitHub</dd>
            </div>
          </dl>
          <p className="mt-8 flex items-center gap-2 font-mono text-[10.5px] text-muted">
            <span className={`h-1.5 w-1.5 rounded-full ${gh.live ? 'bg-forest' : 'bg-faint'}`} />
            {gh.live ? 'Live from the GitHub API' : 'Cached counts'}
          </p>
        </Reveal>

        <ol className="lg:col-span-9">
          {repos.map((r, i) => {
            const s = repoStat(gh, r.repo);
            return (
              <motion.li key={r.repo} {...reveal(i * 0.05)} className="border-t border-rule last:border-b">
                <a
                  href={`https://github.com/${PROFILE.githubUser}/${r.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group -mx-4 grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-2 rounded-[4px] px-4 py-5 transition-colors duration-300 hover:bg-surface md:grid-cols-[32px_1fr_auto]"
                >
                  <span className="hidden pt-2 font-mono text-[11px] text-faint md:block">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-serif text-[24px] leading-tight text-ink transition-colors duration-300 group-hover:text-forest">{r.title}</h3>
                    <p className="mt-1 max-w-2xl text-[14.5px] leading-relaxed text-muted">{r.summary}</p>
                    <p className="mt-2 font-mono text-[11px] text-faint">{r.topics.join('  ·  ')}</p>
                  </div>
                  <div className="flex items-center gap-4 pt-2 font-mono text-[12px] text-ink-soft">
                    <span className="inline-flex items-center gap-1.5" title="Stars">
                      <Star size={13} className={s.stars > 0 ? 'fill-forest text-forest' : 'text-faint'} aria-hidden />
                      {fmt(s.stars)}
                      <span className="sr-only">stars</span>
                    </span>
                    <span className="hidden items-center gap-1.5 text-muted sm:inline-flex" title="Forks">
                      <GitFork size={13} aria-hidden />
                      {fmt(s.forks)}
                      <span className="sr-only">forks</span>
                    </span>
                    <ArrowUpRight size={15} className="text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest" />
                  </div>
                </a>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
