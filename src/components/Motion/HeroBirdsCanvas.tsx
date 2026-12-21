import React, { useEffect, useRef } from 'react';

interface BirdAgent {
  x: number;
  y: number;
  vx: number;
  vy: number;
  scale: number;
  wingPhase: number;
  wingSpeed: number;
  baseDepth: number;
}

interface HeroBirdsCanvasProps {
  /** Gates launch animation until guest clicks "Tap to enter" */
  active: boolean;
  width?: number;
  height?: number;
}

/**
 * Cursor-reactive 14-bird flocking silhouette canvas flying diagonally across the dawn sky
 * behind the golden Dravidian temple gopuram spires.
 */
export const HeroBirdsCanvas: React.FC<HeroBirdsCanvasProps> = ({
  active,
  width = 420,
  height = 380,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; inside: boolean }>({
    x: width * 0.65,
    y: height * 0.25,
    inside: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 14 graceful silhouette birds in a rising sky flock kept cleanly in upper-left/right sky arcs away from central text
    const birds: BirdAgent[] = Array.from({ length: 14 }, (_, i) => {
      const leftSide = i % 2 === 0;
      const lane = Math.floor(i / 2);
      return {
        x: leftSide ? 24 + lane * 18 : 300 + lane * 16,
        y: 34 + (lane % 4) * 30 + (leftSide ? 6 : 0),
        vx: (leftSide ? 0.36 : 0.28) + (i % 3) * 0.06,
        vy: -0.09 + (i % 3) * 0.03,
        scale: 0.48 + (i % 4) * 0.12,
        wingPhase: i * 0.9,
        wingSpeed: 0.115 + (i % 3) * 0.018,
        baseDepth: 0.38 + (i % 4) * 0.08,
      };
    });

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerRef.current = {
        x: ((e.clientX - rect.left) / rect.width) * width,
        y: ((e.clientY - rect.top) / rect.height) * height,
        inside:
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom,
      };
    };
    window.addEventListener('pointermove', handleMove, { passive: true });

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (active) {
        const targetX = pointerRef.current.inside ? pointerRef.current.x : width * 0.72;
        const targetY = pointerRef.current.inside ? pointerRef.current.y : height * 0.24;

        for (let i = 0; i < birds.length; i++) {
          const b = birds[i];
          // Subtle steering attraction toward pointer / upper sky breeze
          const dx = targetX - b.x;
          const dy = targetY - b.y;
          const dist = Math.hypot(dx, dy) + 1e-4;
          const pull = pointerRef.current.inside ? 0.0085 : 0.0018;

          b.vx = b.vx * 0.985 + (dx / dist) * pull * 3.0 + 0.004;
          b.vy = b.vy * 0.985 + (dy / dist) * pull * 1.4 - 0.001;

          // Keep gentle cruising speed
          const speed = Math.hypot(b.vx, b.vy);
          if (speed > 1.15) {
            b.vx = (b.vx / speed) * 1.15;
            b.vy = (b.vy / speed) * 1.15;
          }

          b.x += b.vx;
          b.y += b.vy;
          b.wingPhase += b.wingSpeed;

          // Seamless screen wrap around upper sky band
          if (b.x > width + 24) b.x = -20;
          if (b.x < -24) b.x = width + 20;
          if (b.y < 14) b.y = height * 0.56;
          if (b.y > height * 0.65) b.y = 26;

          const flap = Math.sin(b.wingPhase);
          const span = 12 * b.scale;
          const lift = flap * 4.5 * b.scale;

          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(Math.atan2(b.vy, b.vx) * 0.25);
          ctx.beginPath();
          ctx.moveTo(-span, -lift);
          ctx.quadraticCurveTo(-span * 0.42, -lift * 1.35 - 1.5, 0, 0);
          ctx.quadraticCurveTo(span * 0.42, -lift * 1.35 - 1.5, span, -lift);
          ctx.strokeStyle = `rgba(54, 42, 34, ${b.baseDepth.toFixed(2)})`;
          ctx.lineWidth = Math.max(1.15, 1.55 * b.scale);
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [active, width, height]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 w-full"
      style={{ height: `${height}px` }}
    />
  );
};
