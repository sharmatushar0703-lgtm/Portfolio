import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';

interface Card3DProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  fullHeight?: boolean;
  holographicSheen?: boolean;
  maxTilt?: number;
}

export function Card3D({
  children,
  className,
  glowColor = 'rgba(6, 182, 212, 0.24)',
  fullHeight = false,
  holographicSheen = false,
  maxTilt = 7,
  ...props
}: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 280, damping: 26, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 280, damping: 26, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardRef.current.style.setProperty('--spot-x', `${x}px`);
    cardRef.current.style.setProperty('--spot-y', `${y}px`);

    if (prefersReducedMotion) return;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    rawRotateX.set(((y - centerY) / centerY) * -maxTilt);
    rawRotateY.set(((x - centerX) / centerX) * maxTilt);
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn('perspective-1000 w-full', fullHeight && 'h-full')}
      style={
        {
          '--spot-x': '50%',
          '--spot-y': '50%',
        } as React.CSSProperties
      }
      {...props}
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={prefersReducedMotion ? undefined : { scale: 1.01 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className={cn(
          'glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-7 relative overflow-hidden border border-slate-800/90 shadow-xl',
          holographicSheen && 'holo-sheen',
          fullHeight && 'h-full flex flex-col justify-between',
          className
        )}
      >
        {/* Cursor-tracking radial border glow */}
        <div
          className="absolute inset-0 rounded-[inherit] pointer-events-none transition-opacity duration-300 z-0"
          style={{
            opacity: isHovered ? 1 : 0,
            padding: '1px',
            background: `radial-gradient(280px circle at var(--spot-x) var(--spot-y), rgba(6, 182, 212, 0.55), transparent 70%)`,
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {/* Cursor-tracking interior spotlight glare */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(320px circle at var(--spot-x) var(--spot-y), ${glowColor}, transparent 72%)`,
          }}
        />

        <div
          className={cn(
            'relative z-10 w-full',
            fullHeight && 'h-full flex flex-col justify-between'
          )}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}
