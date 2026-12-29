import React from 'react';

export function AmbientBackdrop() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 print:hidden"
      aria-hidden="true"
    >
      {/* Pure CSS radial ambient glows (zero blur() filter GPU cost) */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(640px 420px at 14% 8%, rgba(6, 182, 212, 0.13), transparent 70%)',
            'radial-gradient(580px 460px at 90% 24%, rgba(79, 70, 229, 0.11), transparent 72%)',
            'radial-gradient(520px 420px at 12% 86%, rgba(8, 145, 178, 0.09), transparent 70%)',
            '#030712',
          ].join(', '),
        }}
      />

      {/* Subtle fading perspective horizon grid (static, zero repaint cost) */}
      <div className="absolute left-[-15%] right-[-15%] top-[62%] h-[50vh] horizon-grid opacity-35" />

      {/* Subtle translucent isometric accents (no backdrop-blur!) */}
      <div className="hidden md:block absolute top-[19%] left-[6%] w-40 h-40 rounded-3xl border border-cyan-500/10 bg-cyan-500/[0.02] rotate-45 -skew-x-12 -skew-y-12" />
      <div className="hidden md:block absolute top-[50%] right-[7%] w-52 h-52 rounded-3xl border border-indigo-400/10 bg-indigo-500/[0.02] rotate-45 -skew-x-12 -skew-y-12" />
    </div>
  );
}
