import { motion, useReducedMotion } from 'framer-motion';

/**
 * The "gj" monogram (option E): italic Instrument Serif "g" + "j" with open letter spacing and no frame,
 * outlined from the font so it renders identically everywhere. Coordinates live in a 64×64 box,
 * optically centred on the x-height. Inherits colour from `currentColor`.
 */
export const MONOGRAM_GLYPH =
  'M20.5 51.6Q16.23 51.6 14.02 50.03Q11.81 48.47 11.81 46.31Q11.81 44.42 13.29 42.61Q14.78 40.8 18.77 38.48Q19.37 38.16 19.45 37.75Q19.53 37.35 18.93 36.97Q17.42 36 17.12 34.7Q16.83 33.4 17.8 32.86L21.9 30.49Q22.44 30.22 22.47 29.81Q22.5 29.41 21.9 29.08Q20.44 28.22 19.72 26.63Q18.99 25.03 18.99 23.14Q18.99 20.23 20.42 17.72Q21.85 15.21 24.25 13.64Q26.65 12.08 29.62 12.08Q30.87 12.08 31.73 12.4Q32.38 12.62 32.7 11.97Q33.62 9.97 35.05 8.81Q36.48 7.65 38.05 7.65Q39.18 7.65 39.8 8.24Q40.42 8.84 40.42 9.86Q40.42 10.89 39.83 11.54Q39.24 12.18 38.32 12.18Q37.62 12.18 37.26 11.91Q36.91 11.64 36.64 11.37Q36.37 11.1 35.78 11.1Q34.59 11.1 33.89 12.45Q33.67 12.94 33.78 13.34Q33.89 13.75 34.21 14.18Q35.62 16.02 35.62 18.83Q35.62 21.36 34.51 23.66Q33.4 25.95 31.49 27.55Q29.57 29.14 27.09 29.68Q26.11 29.89 25.33 30.19Q24.55 30.49 23.36 31.24L21.2 32.54Q20.39 33.03 20.77 33.75Q21.15 34.48 22.87 35.13L27.52 36.86Q30.54 37.94 31.7 39.51Q32.86 41.07 32.86 43.18Q32.86 45.77 31.16 47.66Q29.46 49.55 26.65 50.57Q23.85 51.6 20.5 51.6Z M22.6 24.12Q22.6 26.6 23.33 27.71Q24.06 28.81 25.41 28.81Q27.14 28.81 28.63 27.22Q30.11 25.63 31.03 23.12Q31.95 20.61 31.95 17.91Q31.95 15.21 31.24 14.21Q30.54 13.21 29.14 13.21Q27.46 13.21 25.95 14.8Q24.44 16.4 23.52 18.88Q22.6 21.36 22.6 24.12Z M21.09 50.25Q23.2 50.25 25.03 49.55Q26.87 48.85 28.03 47.55Q29.19 46.25 29.19 44.47Q29.19 42.69 28.3 41.53Q27.41 40.37 24.82 39.4L23.79 39.02Q22.82 38.64 21.85 38.75Q20.88 38.86 20.01 39.29Q17.1 40.91 16.07 42.31Q15.05 43.72 15.05 45.39Q15.05 47.39 16.5 48.82Q17.96 50.25 21.09 50.25Z M49.12 7.27Q48.09 7.27 47.42 6.54Q46.74 5.81 46.74 4.79Q46.74 3.33 47.63 2.46Q48.52 1.6 49.66 1.6Q50.74 1.6 51.47 2.28Q52.19 2.95 52.19 4.03Q52.19 5.54 51.28 6.41Q50.36 7.27 49.12 7.27Z M36.21 51.55Q34.32 51.55 33.32 50.49Q32.32 49.44 32.32 47.93Q32.32 46.79 32.92 46.23Q33.51 45.66 34.21 45.66Q35.24 45.66 35.59 46.34Q35.94 47.01 36 47.87Q36.05 48.74 36.27 49.41Q36.48 50.09 37.24 50.09Q37.83 50.09 38.34 49.39Q38.86 48.68 39.45 46.09L46.09 17.69Q46.36 16.5 46.17 15.83Q45.98 15.15 45.17 15.15Q44.2 15.15 43.04 16.58Q41.88 18.02 40.42 22.01Q40.21 22.71 39.67 22.71Q38.86 22.71 39.24 21.74Q40.42 18.02 41.75 15.91Q43.07 13.8 44.42 12.94Q45.77 12.08 46.9 12.08Q48.79 12.08 49.58 13.4Q50.36 14.72 49.66 17.75L44.04 41.94Q43.02 46.42 40.94 48.98Q38.86 51.55 36.21 51.55Z';

type Props = {
  className?: string;
  /** Change this number to replay the "ink" animation (the letters draw themselves, then fill). */
  playKey?: number;
};

const EASE = [0.65, 0, 0.35, 1] as const;

export const Monogram = ({ className = 'h-8 w-8', playKey }: Props) => {
  const reduce = useReducedMotion();
  const animated = playKey !== undefined && !reduce;

  if (!animated) {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden fill="none">
        <path d={MONOGRAM_GLYPH} fill="currentColor" />
      </svg>
    );
  }

  return (
    <motion.svg
      key={playKey}
      viewBox="0 0 64 64"
      className={`overflow-visible ${className}`}
      aria-hidden
      fill="none"
      initial={{ rotate: 0, scale: 1 }}
      animate={{ rotate: [0, -14, 6, 0], scale: [1, 0.9, 1.06, 1] }}
      transition={{ duration: 0.9, times: [0, 0.25, 0.6, 1], ease: 'easeInOut' }}
    >
      {/* 1. a pen stroke traces the outlines… */}
      <motion.path
        d={MONOGRAM_GLYPH}
        stroke="currentColor"
        strokeWidth={0.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 1 }}
        animate={{ pathLength: 1, opacity: [1, 1, 0] }}
        transition={{ pathLength: { duration: 1.1, ease: EASE }, opacity: { duration: 1.5, times: [0, 0.75, 1] } }}
      />
      {/* 2. …then the ink floods in. */}
      <motion.path
        d={MONOGRAM_GLYPH}
        fill="currentColor"
        initial={{ fillOpacity: 0 }}
        animate={{ fillOpacity: 1 }}
        transition={{ duration: 0.5, delay: 0.75, ease: 'easeOut' }}
      />
      {/* 3. a soft green ripple spreads out from the mark and fades. */}
      <motion.circle
        cx={32}
        cy={32}
        r={30}
        stroke="var(--color-forest)"
        strokeWidth={1.2}
        style={{ transformOrigin: '32px 32px' }}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: [0.5, 1.35], opacity: [0, 0.55, 0] }}
        transition={{ duration: 0.9, delay: 0.05, ease: 'easeOut' }}
      />
    </motion.svg>
  );
};
