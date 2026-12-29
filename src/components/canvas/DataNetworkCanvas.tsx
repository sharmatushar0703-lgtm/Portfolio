import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Node3D {
  x: number;
  y: number;
  z: number;
  baseRadius: number;
  color: string;
  phase: number;
}

interface Edge3D {
  a: number;
  b: number;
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
  const count = isMobile ? 28 : 42;
  const nodes: Node3D[] = [];

  for (let i = 0; i < count; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const shell = i % 3 === 0 ? 0.64 : i % 3 === 1 ? 0.94 : 1.16;
    const radius = (isMobile ? 115 : 155) * shell + Math.sin(i * 12.9898) * 14;

    nodes.push({
      x: radius * Math.sin(phi) * Math.cos(theta),
      y: radius * Math.cos(phi) * 0.85,
      z: radius * Math.sin(phi) * Math.sin(theta),
      baseRadius: shell < 0.7 ? 3.2 : shell < 1.0 ? 2.5 : 1.9,
      color: NODE_COLORS[i % NODE_COLORS.length] ?? '#06b6d4',
      phase: (i * 0.7) % (Math.PI * 2),
    });
  }

  const maxDist = isMobile ? 140 : 165;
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
      const distSq = dx * dx + dy * dy + dz * dz;
      if (distSq < maxDist * maxDist && connections < 3) {
        edges.push({ a: i, b: j });
        connections++;
      }
    }
  }

  const pulseCount = Math.min(isMobile ? 10 : 16, edges.length);
  const pulses: PulsePacket[] = Array.from({ length: pulseCount }, (_, idx) => ({
    edgeIndex: edges.length > 0 ? (idx * Math.floor(edges.length / Math.max(1, pulseCount))) % edges.length : 0,
    t: Math.random(),
    speed: 0.005 + Math.random() * 0.006,
    forward: idx % 2 === 0,
    color: idx % 2 === 0 ? '#67e8f9' : '#38bdf8',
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

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let isVisible = true;
    let isTabVisible = !document.hidden;
    let isRunning = false;
    let rafId = 0;
    let width = wrapper.clientWidth || 480;
    let height = wrapper.clientHeight || 350;

    const isMobile = window.innerWidth < 768;
    const { nodes, edges, pulses } = createNetwork(isMobile);

    // Precompute ring points once
    const ringPoints = Array.from({ length: 48 }, (_, i) => {
      const a = (i / 48) * Math.PI * 2;
      const r = isMobile ? 140 : 192;
      return { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.2, z: Math.sin(a) * r };
    });

    // Cached background core gradient (rebuilt ONLY on resize, never per-frame!)
    let coreGlow: CanvasGradient | null = null;

    const resize = () => {
      width = wrapper.clientWidth || 480;
      height = wrapper.clientHeight || 350;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = width / 2;
      const cy = height / 2;
      coreGlow = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.min(width, height) * 0.48);
      coreGlow.addColorStop(0, 'rgba(6, 182, 212, 0.20)');
      coreGlow.addColorStop(0.5, 'rgba(59, 130, 246, 0.06)');
      coreGlow.addColorStop(1, 'rgba(3, 7, 18, 0)');
    };

    resize();

    let targetRotX = 0.16;
    let targetRotY = 0;
    let rotX = 0.16;
    let rotY = 0;
    let lastFrameTime = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = wrapper.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const nx = (e.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width, 1);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height, 1);
      targetRotY = Math.max(-0.5, Math.min(0.5, nx * 0.45));
      targetRotX = Math.max(-0.25, Math.min(0.4, -ny * 0.25 + 0.14));
    };

    const renderFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      if (coreGlow) {
        ctx.fillStyle = coreGlow;
        ctx.fillRect(0, 0, width, height);
      }

      const cx = width / 2;
      const cy = height / 2;
      const focal = isMobile ? 410 : 520;
      const cameraZ = isMobile ? 450 : 490;

      const autoSpin = prefersReducedMotion ? 0 : t * 0.18;
      rotY += (targetRotY + autoSpin - rotY) * 0.05;
      rotX += (targetRotX - rotX) * 0.05;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Orbital ring
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.13)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < ringPoints.length; i++) {
        const rp = ringPoints[i];
        if (!rp) continue;
        const x1 = rp.x * cosY - rp.z * sinY;
        const z1 = rp.x * sinY + rp.z * cosY;
        const y2 = rp.y * cosX - z1 * sinX;
        const z2 = rp.y * sinX + z1 * cosX;
        const scale = focal / (cameraZ + z2);
        const sx = cx + x1 * scale;
        const sy = cy + y2 * scale;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.stroke();

      // Project nodes
      const projected = nodes.map((n) => {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.x * sinY + n.z * cosY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = n.y * sinX + z1 * cosX;
        const scale = focal / (cameraZ + z2);
        return {
          sx: cx + x1 * scale,
          sy: cy + y2 * scale,
          z: z2,
          scale,
          node: n,
        };
      });

      // Draw edges in a single batched path!
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.22)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      for (const e of edges) {
        const pa = projected[e.a];
        const pb = projected[e.b];
        if (!pa || !pb) continue;
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
      }
      ctx.stroke();

      // Draw traveling pulse packets (zero gradient allocations!)
      if (!prefersReducedMotion && edges.length > 0) {
        ctx.lineWidth = 1.8;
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
          const tailT = Math.max(0, pulse.t - 0.12);
          const tx = pa.sx + (pb.sx - pa.sx) * tailT;
          const ty = pa.sy + (pb.sy - pa.sy) * tailT;

          ctx.strokeStyle = 'rgba(103, 232, 249, 0.65)';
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

      // Draw depth-sorted nodes with lightweight concentric glow (zero createRadialGradient!)
      const sorted = [...projected].sort((a, b) => b.z - a.z);
      for (const p of sorted) {
        const r = Math.max(1.3, p.node.baseRadius * p.scale);
        const alpha = Math.max(0.32, Math.min(1, (300 - p.z) / 500));

        ctx.globalAlpha = alpha * 0.22;
        ctx.fillStyle = '#06b6d4';
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r * 3.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.node.color;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (timeMs: number) => {
      if (!isVisible || !isTabVisible) {
        isRunning = false;
        return;
      }
      // Smooth 30fps cap for ultra-low CPU/battery usage while staying buttery smooth
      if (timeMs - lastFrameTime >= 32) {
        lastFrameTime = timeMs;
        renderFrame(timeMs);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (prefersReducedMotion || isRunning || !isVisible || !isTabVisible) return;
      isRunning = true;
      rafId = window.requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      isRunning = false;
      window.cancelAnimationFrame(rafId);
    };

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && isVisible) startLoop();
      else stopLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && isTabVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 }
    );
    observer.observe(wrapper);

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);
    if (!prefersReducedMotion && !isMobile) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    if (prefersReducedMotion) {
      renderFrame(0);
    } else {
      renderFrame(0);
      startLoop();
    }

    return () => {
      stopLoop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibility);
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
