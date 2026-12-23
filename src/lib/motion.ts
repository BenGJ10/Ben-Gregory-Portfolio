/** Shared easing: a soft ease-out used for every transition on the site. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Props for any motion element (li, article, tr…) to fade up once on scroll. */
export const reveal = (delay = 0, y = 12) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  transition: { duration: 0.6, ease: EASE, delay },
});
