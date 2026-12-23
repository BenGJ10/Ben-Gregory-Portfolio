/** A small green "live" indicator: the dot blinks softly while a ring ripples out. Still for reduced-motion users. */
export const StatusDot = ({ className = '' }: { className?: string }) => (
  <span aria-hidden className={`relative inline-flex h-1.5 w-1.5 shrink-0 ${className}`}>
    <span className="absolute inset-0 rounded-full bg-forest opacity-60 animate-ping motion-reduce:hidden" />
    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-forest animate-[blink_1.6s_ease-in-out_infinite] motion-reduce:animate-none" />
  </span>
);
