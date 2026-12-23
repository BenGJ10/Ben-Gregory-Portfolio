import type { ReactNode } from 'react';
import { Reveal, Rule } from './Reveal';

type Props = { index: string; label: string; title: ReactNode; aside?: ReactNode };

/** Numbered section heading: mono index + label, serif title, optional right-hand note, drawn rule. */
export const SectionHeader = ({ index, label, title, aside }: Props) => (
  <header className="mb-10 md:mb-14">
    <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="label mb-3 flex items-center gap-3">
          <span className="text-forest">{index}</span>
          <span aria-hidden className="h-px w-6 bg-rule-strong" />
          {label}
        </p>
        <h2 className="font-serif text-4xl leading-[1.05] tracking-[-0.01em] text-ink md:text-5xl">{title}</h2>
      </div>
      {aside && <div className="max-w-sm text-sm leading-relaxed text-muted md:text-right">{aside}</div>}
    </Reveal>
    <Rule className="mt-6" />
  </header>
);
