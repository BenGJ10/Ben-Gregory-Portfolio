import type { CSSProperties } from 'react';
import type { BrandIcon as Icon } from '../../assets/icons/brands';

type Props = { icon: Icon; className?: string; title?: string };

/**
 * Monochrome brand mark. It renders in the current text colour and takes the brand's own colour
 * when an ancestor with the `group` class is hovered or focused.
 * Near-black brand colours keep the ink colour so they stay visible.
 */
export const BrandIcon = ({ icon, className = 'h-5 w-5', title }: Props) => (
  <svg
    viewBox="0 0 24 24"
    role={title ? 'img' : undefined}
    aria-hidden={title ? undefined : true}
    aria-label={title}
    className={`shrink-0 fill-current transition-colors duration-300 group-hover:text-[var(--brand)] group-focus-visible:text-[var(--brand)] ${className}`}
    style={{ '--brand': icon.hex === '#000000' || icon.hex === '#181717' ? 'var(--color-ink)' : icon.hex } as CSSProperties}
  >
    <path d={icon.path} />
  </svg>
);
