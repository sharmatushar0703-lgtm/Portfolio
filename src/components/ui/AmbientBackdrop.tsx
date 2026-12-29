import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export function AmbientBackdrop() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  const layerOneY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const layerTwoY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const layerThreeY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 print:hidden"
      aria-hidden="true"
    >
      {/* Base obsidian fill */}
      <div className="absolute inset-0 bg-[#030712]" />

      {/* Soft radial cyan & indigo ambient orbs */}
      <div className="absolute -top-32 left-[10%] w-[560px] h-[420px] rounded-full bg-cyan-500/12 blur-[145px]" />
      <div className="absolute top-[18%] right-[-8%] w-[520px] h-[440px] rounded-full bg-indigo-600/10 blur-[155px]" />
      <div className="absolute bottom-[12%] left-[-10%] w-[480px] h-[420px] rounded-full bg-cyan-600/8 blur-[160px]" />

      {/* Fading perspective horizon grid */}
      <div className="absolute left-[-20%] right-[-20%] top-[62%] h-[55vh] horizon-grid opacity-45" />

      {/* Ultra-low-opacity drifting isometric glass layers */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: layerOneY }}
        className="hidden md:block absolute top-[18%] left-[6%] w-44 h-44 rounded-3xl border border-cyan-500/10 bg-cyan-500/[0.02] backdrop-blur-sm iso-float"
      />
      <motion.div
        style={prefersReducedMotion ? undefined : { y: layerTwoY }}
        className="hidden md:block absolute top-[48%] right-[7%] w-56 h-56 rounded-3xl border border-indigo-400/10 bg-indigo-500/[0.02] backdrop-blur-sm iso-float-delayed"
      />
      <motion.div
        style={prefersReducedMotion ? undefined : { y: layerThreeY }}
        className="hidden lg:block absolute top-[76%] left-[14%] w-36 h-36 rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.015] backdrop-blur-sm iso-float"
      />

      {/* Delicate film grain texture */}
      <div className="absolute inset-0 ambient-grain opacity-[0.032]" />
    </div>
  );
}
