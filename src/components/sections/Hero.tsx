import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import profileImg from '../../assets/bengregory.jpg';
import { PROFILE, SOCIALS } from '../../data/profile';
import { useGitHubStats } from '../../lib/useGitHubStats';
import { BrandIcon } from '../ui/BrandIcon';
import { PinnedPhoto, type PhotoStyle } from '../ui/PinnedPhoto';
import { Portrait, type PortraitStyle } from '../ui/Portrait';
import { StatusDot } from '../ui/StatusDot';

import { EASE } from '../../lib/motion';

const PRINT_STYLES: PhotoStyle[] = ['pinned', 'taped', 'sticky', 'clipped', 'stacked'];

const HEADLINE: React.ReactNode[] = [
  'I build backend systems',
  <>
    that <em className="text-forest">stay up</em> when it
  </>,
  'matters.',
];

/** Each headline line slides up from behind a mask, staggered. */
const Line = ({ children, i }: { children: React.ReactNode; i: number }) => (
  <span className="block overflow-hidden pb-[0.06em]">
    <motion.span
      className="block"
      initial={{ y: '105%' }}
      animate={{ y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.09 }}
    >
      {children}
    </motion.span>
  </span>
);

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay },
});

export const Hero = () => {
  const gh = useGitHubStats();

  const stats = [
    { value: '3×', label: 'AWS Certified' },
    { value: '700+', label: 'DSA problems solved' },
    { value: '1750', label: 'LeetCode contest rating' },
    {
      value: (
        <span className="inline-flex items-baseline gap-1.5">
          {gh.totalStars}
          <Star className="h-4 w-4 -translate-y-0.5 fill-forest text-forest" aria-hidden />
        </span>
      ),
      label: gh.live ? 'GitHub stars · live' : 'GitHub stars',
    },
  ];

  return (
    <section id="top" className="relative pt-28 md:pt-36">
      <div className="container-page">
        <div className="grid grid-cols-1 items-end gap-12 md:grid-cols-[1fr_270px] lg:grid-cols-[1fr_310px] lg:gap-20">
          <div>
            <motion.p {...fadeUp(0)} className="label mb-6 flex items-center gap-2.5">
              <StatusDot />
              {PROFILE.eyebrow}
            </motion.p>

            <h1 className="font-serif text-[44px] leading-[1.02] tracking-[-0.015em] text-ink sm:text-6xl lg:text-[76px]">
              {HEADLINE.map((line, i) => (
                <Line key={i} i={i}>
                  {line}
                </Line>
              ))}
            </h1>

            <motion.p {...fadeUp(0.45)} className="mt-7 max-w-xl text-[17px] leading-relaxed text-muted">
              {PROFILE.lede}
            </motion.p>

            <motion.div {...fadeUp(0.55)} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors duration-200 hover:bg-forest"
              >
                Selected work
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <ul className="flex items-center gap-5">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-sm text-ink-soft transition-colors hover:text-ink">
                      {s.icon && <BrandIcon icon={s.icon} className="h-4 w-4 text-muted" />}
                      {s.label}
                      <ArrowUpRight size={13} className="text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {PRINT_STYLES.includes(PROFILE.photoStyle as PhotoStyle) ? (
            <PinnedPhoto src={profileImg} alt={`Portrait of ${PROFILE.name}`} variant={PROFILE.photoStyle as PhotoStyle} />
          ) : (
            <Portrait
              src={profileImg}
              alt={`Portrait of ${PROFILE.name}`}
              variant={PROFILE.photoStyle as PortraitStyle}
              name={PROFILE.name}
              role="Software Developer"
            />
          )}
        </div>

        <motion.dl {...fadeUp(0.7)} className="mt-16 grid grid-cols-2 border-t border-rule md:mt-20 md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-5 md:py-6 ${i % 2 === 1 ? 'pl-5 md:pl-0' : ''} ${i > 1 ? 'border-t border-rule md:border-t-0' : ''}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-serif text-[34px] leading-none text-ink md:text-[40px]">{s.value}</dd>
              <dd className="mt-2 text-[13px] text-muted">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};
