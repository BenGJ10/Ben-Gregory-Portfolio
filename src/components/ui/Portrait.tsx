import { motion } from 'framer-motion';
import { EASE } from '../../lib/motion';

export type PortraitStyle = 'frame' | 'arch' | 'circle' | 'card' | 'marks' | 'block';

type Props = { src: string; alt: string; variant: PortraitStyle; name?: string; role?: string; width?: number; height?: number };

/**
 * Straight, quiet presentations of the hero portrait. Every variant sits square to the page,
 * fades up once on load, and reacts to hover only with a small shift of its frame.
 */
export const Portrait = ({ src, alt, variant, name, role, width = 413, height = 531 }: Props) => {
  const img = (className: string) => (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      fetchPriority="high"
      className={`block w-full object-cover object-[center_20%] ${className}`}
    />
  );

  const body = (() => {
    switch (variant) {
      /* Hairline frame offset behind the photo. */
      case 'frame':
        return (
          <div className="group relative pb-4 pr-4">
            <span aria-hidden className="absolute inset-0 left-4 top-4 rounded-[3px] border border-ink/45 transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-1 group-hover:translate-y-1" />
            <div className="relative overflow-hidden rounded-[3px]">{img('aspect-[4/5]')}</div>
          </div>
        );

      /* Arched top, like a gallery window. */
      case 'arch':
        return (
          <div className="group relative">
            <span aria-hidden className="absolute -inset-2.5 rounded-t-full border border-rule-strong transition-colors duration-300 group-hover:border-forest/50" />
            <div className="relative overflow-hidden rounded-t-full bg-paper-deep">{img('aspect-[4/5]')}</div>
          </div>
        );

      /* Round portrait inside a thin double ring. */
      case 'circle':
        return (
          <div className="group relative mx-auto aspect-square w-full max-w-[300px]">
            <span aria-hidden className="absolute -inset-3 rounded-full border border-rule-strong transition-colors duration-300 group-hover:border-forest/50" />
            <div className="relative h-full overflow-hidden rounded-full">{img('h-full')}</div>
          </div>
        );

      /* A white card with name and role underneath, like a staff profile. */
      case 'card':
        return (
          <div className="rounded-xl border border-rule bg-surface p-2.5 shadow-[0_1px_2px_rgba(23,24,26,.04),0_24px_40px_-28px_rgba(23,24,26,.35)] transition-shadow duration-300 hover:shadow-[0_1px_2px_rgba(23,24,26,.05),0_30px_48px_-28px_rgba(23,24,26,.45)]">
            <div className="overflow-hidden rounded-lg">{img('aspect-[4/5]')}</div>
            <div className="flex items-baseline justify-between gap-3 px-1.5 pb-1 pt-3">
              <span className="font-serif text-[19px] leading-none text-ink">{name}</span>
              <span className="label text-[10px]">{role}</span>
            </div>
          </div>
        );

      /* Corner crop marks, like a print proof or blueprint. */
      case 'marks': {
        const mark = 'absolute h-5 w-5 border-forest transition-all duration-300';
        return (
          <div className="group relative p-3">
            <span aria-hidden className={`${mark} left-0 top-0 border-l border-t group-hover:-left-1 group-hover:-top-1`} />
            <span aria-hidden className={`${mark} right-0 top-0 border-r border-t group-hover:-right-1 group-hover:-top-1`} />
            <span aria-hidden className={`${mark} bottom-0 left-0 border-b border-l group-hover:-bottom-1 group-hover:-left-1`} />
            <span aria-hidden className={`${mark} bottom-0 right-0 border-b border-r group-hover:-bottom-1 group-hover:-right-1`} />
            {img('aspect-[4/5]')}
          </div>
        );
      }

      /* Solid tinted block offset behind the photo. */
      case 'block':
        return (
          <div className="group relative pl-5 pt-5">
            <span aria-hidden className="absolute bottom-5 left-0 right-5 top-0 rounded-md bg-[#D5E2D9] transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-x-1 group-hover:-translate-y-1" />
            <div className="relative overflow-hidden rounded-md">{img('aspect-[4/5]')}</div>
          </div>
        );
    }
  })();

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[280px] md:max-w-none"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
    >
      {body}
    </motion.div>
  );
};
