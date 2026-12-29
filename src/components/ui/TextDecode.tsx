import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TextDecodeProps {
  text: string;
  className?: string;
}

const CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ/_-.';

export function TextDecode({ text, className = '' }: TextDecodeProps) {
  const prefersReducedMotion = useReducedMotion();
  const [output, setOutput] = useState(prefersReducedMotion ? text : '');

  useEffect(() => {
    if (prefersReducedMotion) {
      setOutput(text);
      return;
    }

    let frame = 0;
    const totalFrames = text.length * 2 + 6;
    const interval = window.setInterval(() => {
      frame += 1;
      const resolvedCount = Math.floor(frame / 2);

      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < resolvedCount) return char;
          if (idx <= resolvedCount + 3) {
            return CHARS[(frame * 7 + idx * 13) % CHARS.length];
          }
          return '';
        })
        .join('');

      setOutput(next);

      if (frame >= totalFrames) {
        setOutput(text);
        window.clearInterval(interval);
      }
    }, 28);

    return () => window.clearInterval(interval);
  }, [text, prefersReducedMotion]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{output || text}</span>
    </span>
  );
}
