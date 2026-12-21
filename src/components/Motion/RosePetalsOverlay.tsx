import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface RosePetalsOverlayProps {
  active: boolean;
}

interface PetalSpec {
  id: number;
  startX: number;
  driftX: number;
  delay: number;
  duration: number;
  rotateStart: number;
  rotateEnd: number;
  scale: number;
  variant: 'crimson' | 'blush';
}

/**
 * Crisp two-variant SVGs (deep ruby crimson #74202f..#e07588 & blush-rose #803a46..#ef96a5)
 * drifting lazily across the temple entrance after cover reveal.
 */
export const RosePetalsOverlay: React.FC<RosePetalsOverlayProps> = ({ active }) => {
  const petals = useMemo<PetalSpec[]>(
    () => [
      { id: 0, startX: 14, driftX: 28, delay: 0.2, duration: 9.2, rotateStart: -22, rotateEnd: 110, scale: 0.85, variant: 'crimson' },
      { id: 1, startX: 34, driftX: -22, delay: 1.4, duration: 10.6, rotateStart: 15, rotateEnd: -135, scale: 0.72, variant: 'blush' },
      { id: 2, startX: 56, driftX: 34, delay: 0.7, duration: 8.8, rotateStart: 40, rotateEnd: 210, scale: 0.92, variant: 'crimson' },
      { id: 3, startX: 78, driftX: -26, delay: 2.3, duration: 11.4, rotateStart: -45, rotateEnd: 85, scale: 0.68, variant: 'blush' },
      { id: 4, startX: 24, driftX: 19, delay: 4.1, duration: 10.0, rotateStart: 12, rotateEnd: 190, scale: 0.78, variant: 'blush' },
      { id: 5, startX: 66, driftX: -18, delay: 3.4, duration: 9.7, rotateStart: -15, rotateEnd: -160, scale: 0.84, variant: 'crimson' },
      { id: 6, startX: 88, driftX: -30, delay: 5.0, duration: 11.0, rotateStart: 25, rotateEnd: 145, scale: 0.75, variant: 'crimson' },
    ],
    [],
  );

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ zIndex: 28 }}
    >
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{
            left: `${petal.startX}%`,
            top: '-32px',
            opacity: 0,
            rotate: petal.rotateStart,
            scale: petal.scale,
          }}
          animate={{
            top: ['0%', '35%', '75%', '108%'],
            left: [
              `${petal.startX}%`,
              `${petal.startX + petal.driftX * 0.45}%`,
              `${petal.startX - petal.driftX * 0.25}%`,
              `${petal.startX + petal.driftX}%`,
            ],
            opacity: [0, 0.9, 0.82, 0],
            rotate: [petal.rotateStart, petal.rotateEnd],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute"
          style={{ width: 16, height: 22 }}
        >
          <svg viewBox="0 0 20 28" width="16" height="22" fill="none">
            <defs>
              <linearGradient
                id={`petal-grad-${petal.id}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                {petal.variant === 'crimson' ? (
                  <>
                    <stop offset="0%" stopColor="#74202f" />
                    <stop offset="58%" stopColor="#b94158" />
                    <stop offset="100%" stopColor="#e07588" />
                  </>
                ) : (
                  <>
                    <stop offset="0%" stopColor="#803a46" />
                    <stop offset="55%" stopColor="#cc6c7e" />
                    <stop offset="100%" stopColor="#ef96a5" />
                  </>
                )}
              </linearGradient>
            </defs>
            <path
              d="M10 1 C16 4 19 12 17 20 C15 26 9 27 5 25 C1 22 0 14 3 7 C5 3 8 1 10 1 Z"
              fill={`url(#petal-grad-${petal.id})`}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
