import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';

const AnimatedCounter = ({ from, to, duration = 2.5, decimals = 0, inView }: { from: number, to: number, duration?: number, decimals?: number, inView: boolean }) => {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => latest.toFixed(decimals));

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, { duration, ease: "easeOut" });
      return controls.stop;
    }
  }, [count, to, duration, inView]);

  return <motion.span>{rounded}</motion.span>;
};

export const Stats = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const stats: { value: number; suffix: string; label: string; decimals?: number }[] = [
    { value: 600, suffix: '+', label: 'DSA Problems Solved' },
    { value: 3, suffix: 'x', label: 'AWS Certified' },
    { value: 55, suffix: '+', label: 'GitHub Repos' },
    { value: 12, suffix: '+', label: 'Projects Built' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 100, damping: 10 }
    }
  };

  return (
    <section className="relative py-20 bg-gradient-to-r from-teal-500 to-cyan-500 overflow-hidden z-20 shadow-xl text-white">
      {/* Dynamic Background Elements */}
      <motion.div
        className="absolute -top-[200px] -left-[200px] w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px] pointer-events-none"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-[200px] -right-[200px] w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px] pointer-events-none"
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="flex flex-col items-center justify-center p-6 relative group cursor-default"
            >
              {/* Divider lines for desktop */}
              {idx !== stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent pointer-events-none" />
              )}

              {/* Hover effect behind numbers */}
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 rounded-2xl transition-all duration-500 opacity-0 group-hover:opacity-100 pointer-events-none" />

              <div className="text-5xl md:text-6xl font-bold font-fira mb-3 drop-shadow-sm flex items-center justify-center relative z-10">
                <AnimatedCounter from={0} to={stat.value} decimals={stat.decimals} inView={inView} />
                <span className="ml-1">{stat.suffix}</span>
              </div>
              <div className="font-medium text-sm md:text-base uppercase tracking-[0.2em] relative z-10 text-teal-50 group-hover:text-white transition-colors duration-300 text-center">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
