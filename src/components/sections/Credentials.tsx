import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { leetcode } from '../../assets/icons/brands';
import { AWS_CERTS, EDUCATION, LEETCODE, SPECIALIZATIONS } from '../../data/credentials';
import { BrandIcon } from '../ui/BrandIcon';
import { Reveal } from '../ui/Reveal';
import { reveal } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';

const SubHead = ({ children }: { children: React.ReactNode }) => <h3 className="label mb-5">{children}</h3>;

export const Credentials = () => (
  <section id="credentials" className="container-page py-20 md:py-28">
    <SectionHeader index="06" label="Credentials" title={<>Certified, <em>verified</em>, and still learning</>} />

    {/* AWS certifications */}
    <SubHead>AWS certifications</SubHead>
    <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-rule bg-rule md:grid-cols-3">
      {AWS_CERTS.map((c, i) => (
        <motion.li key={c.code} {...reveal(i * 0.07)} className="group flex flex-col bg-paper p-6 transition-colors duration-300 hover:bg-surface">
          <div className="flex items-start justify-between">
            <img src={c.badge} alt={`AWS Certified ${c.title} badge`} width={72} height={72} loading="lazy" className="h-[72px] w-[72px] transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-rotate-3 group-hover:scale-105" />
            <span className="font-mono text-[11px] text-muted">{c.code}</span>
          </div>
          <p className="mt-6 text-[13px] text-muted">AWS Certified · {c.level}</p>
          <h4 className="font-serif text-[26px] leading-tight text-ink">{c.title}</h4>
          <div className="mt-auto flex items-center justify-between pt-6 text-[13px]">
            <span className="text-muted">Valid until {c.validTill}</span>
            <a href={c.verify} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-forest" aria-label={`Verify ${c.title} certification`}>
              <span className="link !text-forest">Verify</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </motion.li>
      ))}
    </ul>

    <div className="mt-16 grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-12">
      {/* Specializations */}
      <Reveal>
        <SubHead>Specialisations</SubHead>
        <ul>
          {SPECIALIZATIONS.map((s) => (
            <li key={s.title} className="flex items-baseline justify-between gap-4 border-t border-rule py-4 last:border-b">
              <div>
                <p className="text-[15.5px] text-ink">{s.title}</p>
                <p className="mt-0.5 text-[13px] text-muted">{s.issuer}</p>
              </div>
              {s.note && <span className="shrink-0 rounded-full bg-forest-soft px-2.5 py-1 font-mono text-[10.5px] text-forest">{s.note}</span>}
            </li>
          ))}
        </ul>
      </Reveal>

      {/* Competitive programming */}
      <Reveal delay={0.08}>
        <SubHead>Competitive programming</SubHead>
        <a
          href={LEETCODE.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group block rounded-[4px] border border-rule p-6 transition-colors duration-300 hover:border-rule-strong hover:bg-surface"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[14px] text-ink-soft">
              <BrandIcon icon={leetcode} className="h-4 w-4 text-muted" /> LeetCode
            </span>
            <ArrowUpRight size={15} className="text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest" />
          </div>
          <p className="mt-5 font-serif text-6xl leading-none text-ink">{LEETCODE.rating}</p>
          <p className="mt-2 text-[13px] text-muted">Contest rating · top {LEETCODE.topPercent}% globally</p>
          <dl className="mt-6 grid grid-cols-3 border-t border-rule pt-4">
            {[
              ['Solved', LEETCODE.solved],
              ['Contests', String(LEETCODE.contests)],
              ['Global rank', LEETCODE.globalRank],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="label">{k}</dt>
                <dd className="mt-1 font-mono text-[15px] text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </a>
      </Reveal>
    </div>

    {/* Education */}
    <div className="mt-16">
      <SubHead>Education</SubHead>
      <ol>
        {EDUCATION.map((e, i) => (
          <motion.li
            key={e.degree}
            {...reveal(i * 0.06)}
            className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-rule py-5 last:border-b md:grid-cols-12"
          >
            <span className="label pt-1.5 md:col-span-2">{e.period}</span>
            <div className="col-span-2 row-start-2 md:col-span-8 md:row-start-auto">
              <h4 className="font-serif text-[24px] leading-tight text-ink">{e.degree}</h4>
              <p className="mt-0.5 text-[14px] text-muted">{e.school}</p>
            </div>
            <span className="row-start-1 text-right font-mono text-[13px] text-ink md:col-span-2 md:row-start-auto md:pt-1.5">{e.score}</span>
          </motion.li>
        ))}
      </ol>
    </div>
  </section>
);
