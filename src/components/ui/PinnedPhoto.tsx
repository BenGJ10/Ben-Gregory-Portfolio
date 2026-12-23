import { motion } from 'framer-motion';
import { useId } from 'react';

export type PhotoStyle = 'pinned' | 'taped' | 'sticky' | 'clipped' | 'stacked';

type Props = { src: string; alt: string; caption?: string; variant: PhotoStyle; width?: number; height?: number };

/** Resting tilt of the print for each variant (degrees, positive = clockwise). */
const TILT: Record<PhotoStyle, number> = { pinned: 3, taped: -2.5, sticky: 2.5, clipped: 1.5, stacked: 2 };

const SHADOW = '0 1px 1px rgba(23,24,26,.06), 0 2px 4px rgba(23,24,26,.05), 0 18px 36px -18px rgba(23,24,26,.45)';

/** A glossy push pin seen from above, with its shadow falling down-right. */
const Pin = () => {
  const id = useId();
  return (
    <svg width="36" height="36" viewBox="0 0 30 30" aria-hidden className="overflow-visible">
      <defs>
        <radialGradient id={`${id}-head`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#4F8F72" />
          <stop offset="55%" stopColor="#1F4D3A" />
          <stop offset="100%" stopColor="#0F271D" />
        </radialGradient>
        <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
      </defs>
      <ellipse cx="19.5" cy="20.5" rx="8" ry="4.5" fill="rgba(23,24,26,.28)" filter={`url(#${id}-blur)`} />
      <circle cx="15" cy="14" r="9" fill={`url(#${id}-head)`} />
      <ellipse cx="12" cy="10.5" rx="3.2" ry="2.2" fill="#fff" opacity=".45" />
    </svg>
  );
};

/** A strip of semi-transparent masking tape with torn ends. */
const Tape = ({ className }: { className: string }) => (
  <span
    aria-hidden
    className={`absolute z-20 h-7 w-24 bg-[#E9E1CB]/80 shadow-[0_1px_2px_rgba(23,24,26,.12)] backdrop-blur-[1px] ${className}`}
    style={{ clipPath: 'polygon(3% 0, 97% 4%, 100% 30%, 96% 55%, 100% 80%, 97% 100%, 2% 96%, 0 70%, 4% 45%, 0 18%)' }}
  />
);

/** A metal paper clip gripping the top edge. */
const Clip = () => (
  <svg width="26" height="64" viewBox="0 0 26 64" aria-hidden className="absolute -top-6 left-6 z-20 -rotate-6 drop-shadow-[1px_2px_1.5px_rgba(23,24,26,.25)]">
    <path d="M8 10v34a6 6 0 0 0 12 0V8a5 5 0 0 0-10 0v32a2.5 2.5 0 0 0 5 0V12" fill="none" stroke="#8E8A82" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M8 10v34a6 6 0 0 0 12 0V8" fill="none" stroke="#C9C4BA" strokeWidth="1" strokeLinecap="round" transform="translate(-0.6 -0.4)" />
  </svg>
);

/**
 * The hero portrait presented as a physical print on the page: pinned, taped, on a sticky note,
 * paper-clipped or stacked. Swings into its resting tilt on load and straightens slightly on hover.
 */
export const PinnedPhoto = ({ src, alt, caption, variant, width = 413, height = 531 }: Props) => {
  const tilt = TILT[variant];

  const print = (
    <motion.div
      className="relative z-10 bg-[#FFFDF8] p-2.5 pb-0"
      style={{ boxShadow: SHADOW, transformOrigin: variant === 'pinned' || variant === 'sticky' ? '50% 2%' : '50% 50%' }}
      initial={{ rotate: variant === 'pinned' || variant === 'sticky' ? -6 : 0, opacity: 0, y: 10 }}
      animate={{ rotate: tilt, opacity: 1, y: 0 }}
      whileHover={{ rotate: tilt / 3, y: -4 }}
      transition={{ type: 'spring', stiffness: 90, damping: 9, mass: 0.9, opacity: { duration: 0.4 } }}
    >
      <div className="overflow-hidden">
        <img src={src} alt={alt} width={width} height={height} fetchPriority="high" className="aspect-[4/5] w-full object-cover object-[center_20%]" />
      </div>
      {caption ? (
        <p className="py-3 text-center font-serif text-[19px] italic leading-none text-ink-soft">{caption}</p>
      ) : (
        <div aria-hidden className="h-9" />
      )}

      {(variant === 'pinned' || variant === 'sticky') && (
        <motion.span
          className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2"
          initial={{ y: -36, opacity: 0, scale: 1.25 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 520, damping: 22, delay: 0.55 }}
        >
          <Pin />
        </motion.span>
      )}
      {variant === 'taped' && (
        <>
          <Tape className="-left-7 -top-2 -rotate-[38deg]" />
          <Tape className="-right-7 -top-2 rotate-[36deg]" />
        </>
      )}
      {variant === 'clipped' && <Clip />}
    </motion.div>
  );

  return (
    <div className={`relative mx-auto w-full max-w-[280px] px-2 pt-3 md:max-w-none ${variant === 'sticky' ? 'pb-[22%]' : ''}`}>
      {variant === 'sticky' && (
        <motion.div
          aria-hidden
          className="absolute -left-3 top-[50%] z-0 flex aspect-square w-[70%] items-end bg-[#EFE3B6] px-4 pb-4"
          style={{ boxShadow: '0 1px 1px rgba(23,24,26,.05), 0 12px 22px -14px rgba(23,24,26,.4)' }}
          initial={{ rotate: 0, opacity: 0 }}
          animate={{ rotate: -7, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <span className="font-serif text-[20px] italic leading-tight text-forest">
            backend ·<br />
            cloud · coffee
          </span>
        </motion.div>
      )}
      {variant === 'stacked' && (
        <>
          <span aria-hidden className="absolute inset-x-2 bottom-0 top-3 z-0 -rotate-[5deg] border border-rule bg-[#FBF9F4]" style={{ boxShadow: SHADOW }} />
          <span aria-hidden className="absolute inset-x-2 bottom-0 top-3 z-0 rotate-[6deg] border border-rule bg-[#FFFDF8]" style={{ boxShadow: SHADOW }} />
        </>
      )}
      <div className={variant === 'sticky' ? 'relative ml-auto w-[88%]' : 'relative'}>{print}</div>
    </div>
  );
};
