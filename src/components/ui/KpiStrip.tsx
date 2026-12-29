import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { PERSONAL_INFO, type KpiStat } from '@/data/portfolioData';
import { Card3D } from './Card3D';

function CountUpValue({ stat }: { stat: KpiStat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(prefersReducedMotion ? stat.target : stat.target === 2019 ? 2000 : 0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      setDisplay(stat.target);
      return;
    }

    const startValue = stat.target >= 1000 ? stat.target - 24 : 0;
    const duration = stat.target >= 1000 ? 1100 : 900;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + (stat.target - startValue) * eased);
      setDisplay(current);
      if (progress < 1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        setDisplay(stat.target);
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, prefersReducedMotion, stat.target]);

  return (
    <span ref={ref} className="tabular-nums">
      {stat.prefix || ''}
      {display}
      {stat.suffix || ''}
      {stat.secondary && <span className="text-cyan-400/75 text-xl sm:text-3xl">{stat.secondary}</span>}
    </span>
  );
}

export function KpiStrip() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-10 sm:mt-14 w-full">
      {PERSONAL_INFO.stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, delay: i * 0.08 }}
        >
          <Card3D
            glowColor="rgba(6, 182, 212, 0.24)"
            maxTilt={6}
            className="text-center !p-4 sm:!p-6"
          >
            <p className="text-xl sm:text-3xl lg:text-4xl font-extrabold font-mono tracking-tight bg-gradient-to-r from-cyan-300 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
              <CountUpValue stat={stat} />
            </p>
            <p className="text-xs sm:text-sm font-bold text-slate-100 mt-1.5">
              {stat.label}
            </p>
            <p className="text-[10px] sm:text-[11px] text-slate-400 font-mono mt-0.5">
              {stat.sub}
            </p>
          </Card3D>
        </motion.div>
      ))}
    </div>
  );
}
