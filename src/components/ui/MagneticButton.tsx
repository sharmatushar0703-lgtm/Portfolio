import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  wrapperClassName?: string;
  onClick?: () => void;
  href?: string;
  title?: string;
  variant?: 'primary' | 'gleam';
  type?: 'button' | 'submit' | 'reset';
}

export function MagneticButton({
  children,
  className,
  wrapperClassName,
  onClick,
  href,
  title,
  variant = 'gleam',
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.18);
    y.set(dy * 0.18);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const innerClasses = cn(
    'relative z-10 w-full h-full inline-flex items-center justify-center gap-2 rounded-[0.76rem] font-bold transition-colors cursor-pointer whitespace-nowrap',
    variant === 'primary'
      ? 'bg-gradient-to-r from-cyan-500 to-sky-400 hover:from-cyan-400 hover:to-sky-300 text-slate-950 shadow-lg shadow-cyan-500/20'
      : 'bg-slate-950/95 hover:bg-slate-900 text-cyan-300 hover:text-white',
    className
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      className={cn(
        'conic-gleam-wrapper group',
        variant === 'primary' && 'shadow-lg shadow-cyan-500/20',
        wrapperClassName
      )}
    >
      <span className="conic-gleam-ring opacity-75 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
      {href ? (
        <a href={href} title={title} className={innerClasses}>
          {children}
        </a>
      ) : (
        <button type={type} onClick={onClick} title={title} className={innerClasses}>
          {children}
        </button>
      )}
    </motion.div>
  );
}
