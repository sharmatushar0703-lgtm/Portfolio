import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Node3D {
  x: number;
  y: number;
  z: number;
  baseRadius: number;
  color: string;
  phase: number;
  layer: 'core' | 'mid' | 'outer';
}

interface Edge3D {
  a: number;
  b: number;
  dist: number;
}

interface PulsePacket {
  edgeIndex: number;
  t: number;
  speed: number;
  forward: boolean;
  color: string;
}

interface DataNetworkCanvasProps {
  className?: string;
}

const NODE_COLORS = ['#06b6d4', '#38bdf8', '#3b82f6', '#22d3ee', '#94a3b8'] as const;

function createNetwork(isMobile: boolean) {
  const count = isMobile ? 34 : 56;
  const nodes: Node3D[] = [];

  for (let i = 0; i < count; i++) {
    // Fibonacci-ish sphere distribution with slight organic jitter
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const shell = i % 3 === 0 ? 0.62 : i % 3 === 1 ? 0.92 : 1.18;
    const radius = (isMobile ? 120 : 165) * shell + (Math.sin(i * 12.9898) * 18);

    nodes.push({
      x: radius * Math.sin(phi) * Math.cos(theta),
      y: radius * Math.cos(phi) * 0.88,
      z: radius * Math.sin(phi) * Math.sin(theta),
      baseRadius: shell < 0.7 ? 3.2 : shell < 1.0 ? 2.5 : 1.9,
      color: NODE_COLORS[i % NODE_COLORS.length] ?? '#06b6d4',
      phase: (i * 0.7) % (Math.PI * 2),
      layer: shell < 0.7 ? 'core' : shell < 1.0 ? 'mid' : 'outer',
    });
  }

  const maxDist = isMobile ? 132 : 158;
  const edges: Edge3D[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const ni = nodes[i];
    if (!ni) continue;
    let connections = 0;
    for (let j = i + 1; j < nodes.length; j++) {
      const nj = nodes[j];
      if (!nj) continue;
      const dx = ni.x - nj.x;
      const dy = ni.y - nj.y;
      const dz = ni.z - nj.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < maxDist && connections < 4) {
        edges.push({ a: i, b: j, dist });
        connections++;
      }
    }
  }

  const pulseCount = Math.min(isMobile ? 14 : 26, edges.length);
  const pulses: PulsePacket[] = Array.from({ length: pulseCount }, (_, idx) => ({
    edgeIndex: edges.length > 0 ? (idx * Math.floor(edges.length / Math.max(1, pulseCount))) % edges.length : 0,
    t: Math.random(),
    speed: 0.004 + Math.random() * 0.007,
    forward: idx % 2 === 0,
    color: idx % 3 === 0 ? '#67e8f9' : idx % 3 === 1 ? '#06b6d4' : '#60a5fa',
  }));

  return { nodes, edges, pulses };
}

export function DataNetworkCanvas({ className = '' }: DataNetworkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let isVisible = true;
    let rafId = 0;
    let width = wrapper.clientWidth || 520;
    let height = wrapper.clientHeight || 480;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isMobile = window.innerWidth < 768;
    const { nodes, edges, pulses } = createNetwork(isMobile);

    const resize = () => {
      width = wrapper.clientWidth || 520;
      height = wrapper.clientHeight || 480;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    let targetRotX = 0.16;
    let targetRotY = 0;
    let rotX = 0.16;
    let rotY = 0;
    let scrollDepth = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = wrapper.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width, 1);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height, 1);
      targetRotY = nx * 0.55;
      targetRotX = -ny * 0.35 + 0.14;
    };

    const handleScroll = () => {
      scrollDepth = Math.min(1, window.scrollY / Math.max(window.innerHeight, 1));
    };

    window.addEventListener('resize', resize);
    if (!prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    let isRunning = false;

    const startLoop = () => {
      if (prefersReducedMotion || isRunning) return;
      isRunning = true;
      rafId = window.requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      isRunning = false;
      window.cancelAnimationFrame(rafId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(wrapper);

    const renderFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const focal = isMobile ? 420 : 540;
      const cameraZ = (isMobile ? 460 : 500) + scrollDepth * 140;

      // Ambient core glow
      const coreGlow = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.min(width, height) * 0.44);
      coreGlow.addColorStop(0, 'rgba(6, 182, 212, 0.22)');
      coreGlow.addColorStop(0.45, 'rgba(59, 130, 246, 0.08)');
      coreGlow.addColorStop(1, 'rgba(3, 7, 18, 0)');
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      // Subtle latitude/equator orbital rings
      const autoSpin = prefersReducedMotion ? 0 : t * 0.2;
      rotY += (targetRotY + autoSpin - rotY) * 0.045;
      rotX += (targetRotX - rotX) * 0.045;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const project = (x: number, y: number, z: number) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const scale = focal / (cameraZ + z2);
        return {
          sx: cx + x1 * scale,
          sy: cy + y2 * scale,
          z: z2,
          scale,
        };
      };

      // Draw faint orbital guide ring
      ctx.save();
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      const ringRadius = isMobile ? 148 : 205;
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        const p = project(Math.cos(a) * ringRadius, Math.sin(a) * ringRadius * 0.22, Math.sin(a) * ringRadius);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.stroke();
      ctx.restore();

      const projected = nodes.map((n) => {
        const breathe = prefersReducedMotion ? 1 : 1 + Math.sin(t * 1.4 + n.phase) * 0.035;
        return {
          ...project(n.x * breathe, n.y * breathe, n.z * breathe),
          node: n,
        };
      });

      // Draw connecting edges
      for (const e of edges) {
        const pa = projected[e.a];
        const pb = projected[e.b];
        if (!pa || !pb) continue;
        const avgZ = (pa.z + pb.z) / 2;
        const depthAlpha = Math.max(0.05, Math.min(0.42, (280 - avgZ) / 560));

        ctx.strokeStyle = `rgba(6, 182, 212, ${depthAlpha.toFixed(3)})`;
        ctx.lineWidth = avgZ < 0 ? 1.1 : 0.7;
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      }

      // Draw traveling pulse packets
      if (!prefersReducedMotion && edges.length > 0) {
        for (const pulse of pulses) {
          pulse.t += pulse.speed;
          if (pulse.t >= 1) {
            pulse.t = 0;
            pulse.edgeIndex = Math.floor(Math.random() * edges.length);
            pulse.forward = Math.random() > 0.4;
          }

          const edge = edges[pulse.edgeIndex];
          if (!edge) continue;
          const pa = projected[pulse.forward ? edge.a : edge.b];
          const pb = projected[pulse.forward ? edge.b : edge.a];
          if (!pa || !pb) continue;

          const px = pa.sx + (pb.sx - pa.sx) * pulse.t;
          const py = pa.sy + (pb.sy - pa.sy) * pulse.t;
          const tailT = Math.max(0, pulse.t - 0.14);
          const tx = pa.sx + (pb.sx - pa.sx) * tailT;
          const ty = pa.sy + (pb.sy - pa.sy) * tailT;

          const grad = ctx.createLinearGradient(tx, ty, px, py);
          grad.addColorStop(0, 'rgba(6, 182, 212, 0)');
          grad.addColorStop(1, pulse.color);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.stroke();

          ctx.fillStyle = pulse.color;
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Depth-sorted glowing nodes
      const sorted = [...projected].sort((a, b) => b.z - a.z);
      for (const p of sorted) {
        const r = Math.max(1.2, p.node.baseRadius * p.scale);
        const alpha = Math.max(0.28, Math.min(1, (320 - p.z) / 520));

        // Halo
        const halo = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, r * 4.5);
        halo.addColorStop(0, `rgba(6, 182, 212, ${(alpha * 0.45).toFixed(3)})`);
        halo.addColorStop(1, 'rgba(6, 182, 212, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r * 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Core dot
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.node.color;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const loop = (timeMs: number) => {
      if (!isVisible) {
        isRunning = false;
        return;
      }
      renderFrame(timeMs);
      rafId = window.requestAnimationFrame(loop);
    };

    if (prefersReducedMotion) {
      renderFrame(0);
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [prefersReducedMotion]);

  return (
    <div ref={wrapperRef} className={`relative w-full h-full ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

export default DataNetworkCanvas;
