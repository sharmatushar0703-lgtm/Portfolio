import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export function CursorGlow() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const x = useSpring(rawX, { stiffness: 180, damping: 28, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 180, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX - 180);
      rawY.set(e.clientY - 180);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [prefersReducedMotion, rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 w-[360px] h-[360px] rounded-full pointer-events-none z-1 print:hidden"
      style={{
        x,
        y,
        background:
          'radial-gradient(circle, rgba(6, 182, 212, 0.085) 0%, rgba(59, 130, 246, 0.03) 42%, transparent 72%)',
      }}
    />
  );
}
