import { motion, type HTMLMotionProps } from 'framer-motion';

import { EASE } from '../../lib/motion';

type RevealProps = HTMLMotionProps<'div'> & { delay?: number; y?: number };

/**
 * Fades content up once when it scrolls into view.
 * Reduced-motion users get no transform (handled globally by <MotionConfig reducedMotion="user">).
 */
export const Reveal = ({ delay = 0, y = 12, children, ...rest }: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    transition={{ duration: 0.6, ease: EASE, delay }}
    {...rest}
  >
    {children}
  </motion.div>
);

/** A hairline that draws left to right as it enters the viewport. */
export const Rule = ({ className = '' }: { className?: string }) => (
  <motion.div
    aria-hidden
    className={`h-px origin-left bg-rule ${className}`}
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.9, ease: EASE }}
  />
);
