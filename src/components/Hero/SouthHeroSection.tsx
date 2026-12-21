import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { SOUTH_WEDDING_DATA } from '../../data/southWeddingData';
import { HeroBirdsCanvas } from '../Motion/HeroBirdsCanvas';
import { RosePetalsOverlay } from '../Motion/RosePetalsOverlay';

interface SouthHeroSectionProps {
  entered: boolean;
}

/**
 * Multi-layered 2.5D temple entrance diorama.
 * Key signature motion:
 * - Cursor-reactive 14-bird sky canvas behind gopuram spires
 * - Couple title "Drashti WEDS Akash" tilts clockwise and tucks behind the golden gopuram cutout on scroll
 * - "Keep scrolling ↓" remains crisply above the gopuram layer
 */
export const SouthHeroSection: React.FC<SouthHeroSectionProps> = ({ entered }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const { hero } = SOUTH_WEDDING_DATA;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Differential parallax curves across depth planes
  const mountainY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const gopuramY = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const colonnadeY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  // Names tilt slightly clockwise, scale down & slide behind the gopuram cutout!
  const titleY = useTransform(scrollYProgress, [0, 0.72], [0, 148]);
  const titleRotate = useTransform(scrollYProgress, [0, 0.72], [0, 11.5]);
  const titleScale = useTransform(scrollYProgress, [0, 0.72], [1, 0.78]);
  const titleOpacity = useTransform(scrollYProgress, [0.45, 0.85], [1, 0.35]);

  // Keep scrolling cue gently fades out once scroll passes top hero band
  const cueOpacity = useTransform(scrollYProgress, [0.05, 0.38], [1, 0]);

  return (
    <section
      ref={heroRef}
      aria-label="Wedding Invitation Hero"
      className="relative w-full overflow-hidden select-none"
      style={{
        height: '760px',
        background: 'linear-gradient(180deg, #fde4cb 0%, #fef0da 42%, #fffcf4 82%, #fffefa 100%)',
      }}
    >
      {/* Layer 1: Misty Western Ghats Mountains Backdrop */}
      <motion.div
        style={{ y: mountainY, zIndex: 4 }}
        className="pointer-events-none absolute inset-x-0 top-0 h-full will-change-transform"
      >
        <img
          src={hero.mountainsImage}
          alt=""
          className="h-full w-full object-cover object-top"
        />
      </motion.div>

      {/* Layer 2: Soft Rising Dawn Clouds Behind Temple */}
      <motion.div
        initial={{ opacity: 0.45, y: 14 }}
        animate={entered ? { opacity: [0.55, 0.78, 0.55], y: [-6, -24, -6] } : { opacity: 0.45, y: 14 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-20px] top-6 h-56"
        style={{
          zIndex: 6,
          background:
            'radial-gradient(ellipse at 25% 40%, rgba(255, 250, 244, 0.55) 0%, transparent 62%), radial-gradient(ellipse at 78% 28%, rgba(255, 246, 232, 0.5) 0%, transparent 58%)',
        }}
      />

      {/* Layer 3: Cursor-Reactive Flock of 14 Birds Flying in Sky */}
      <div className="pointer-events-none absolute inset-x-0 top-0" style={{ zIndex: 8 }}>
        <HeroBirdsCanvas active={entered} width={420} height={360} />
      </div>

      {/* Layer 4 (Z-12, BELOW Gopuram Z-20!): Couple Title Block That Tilts & Tucks Behind Temple Spires */}
      <motion.div
        data-testid="hero-couple-title"
        style={{
          y: titleY,
          rotate: titleRotate,
          scale: titleScale,
          opacity: titleOpacity,
          zIndex: 12,
          transformOrigin: '50% 45%',
        }}
        className="pointer-events-none absolute inset-x-0 top-[96px] flex flex-col items-center text-center will-change-transform"
      >
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-normal tracking-[-0.01em]"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '44px',
            lineHeight: '44px',
            color: 'var(--token-gold-text)',
          }}
        >
          {hero.brideName}
        </motion.h1>

        <motion.span
          initial={{ opacity: 0, letterSpacing: '0.45em' }}
          animate={entered ? { opacity: 1, letterSpacing: '3.21px' } : { opacity: 0 }}
          transition={{ duration: 0.75, delay: 0.28 }}
          className="my-1.5 font-normal uppercase"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '11px',
            lineHeight: '14px',
            color: 'var(--token-gold-text)',
          }}
        >
          {hero.connectorWord}
        </motion.span>

        <motion.span
          initial={{ opacity: 0, y: 18 }}
          animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.8, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="font-normal tracking-[-0.01em]"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '44px',
            lineHeight: '44px',
            color: 'var(--token-gold-text)',
          }}
        >
          {hero.groomName}
        </motion.span>
      </motion.div>

      {/* Layer 5 (Z-20): Golden Dravidian Temple Gopuram Cutout — Sits In Front of Tucking Titles */}
      <motion.div
        style={{ y: gopuramY, zIndex: 20 }}
        className="pointer-events-none absolute inset-x-0 top-[210px] flex justify-center will-change-transform"
      >
        <img
          src={hero.gopuramCutoutImage}
          alt="Sunlit golden multi-tiered South Indian Dravidian temple gopuram"
          className="w-[272px] max-w-[66%] object-contain drop-shadow-[0_12px_28px_rgba(117,57,0,0.14)]"
        />
      </motion.div>

      {/* Layer 6 (Z-24): Foreground Colonnade Corridor & Couple Walking Hand-in-Hand */}
      <motion.div
        style={{ y: colonnadeY, zIndex: 24 }}
        className="pointer-events-none absolute inset-x-0 bottom-[-14px] will-change-transform"
      >
        <img
          src={hero.colonnadeCoupleImage}
          alt="South Indian groom in ivory veshti and bride in crimson Kanjeevaram silk saree walking hand in hand down the temple courtyard"
          className="w-full object-cover object-bottom"
          style={{ height: '650px' }}
        />
      </motion.div>

      {/* Layer 7 (Z-25, In Front of Temple): Subtle "Keep scrolling ↓" Prompt */}
      <motion.div
        data-testid="hero-scroll-cue"
        style={{ opacity: cueOpacity, zIndex: 25 }}
        className="pointer-events-none absolute inset-x-0 top-[28px] flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ y: 8 }}
          animate={entered ? { y: 0 } : { y: 8 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="scroll-cue-float flex flex-col items-center gap-0.5"
        >
          <span
            className="font-medium tracking-[1px]"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '15px',
              lineHeight: '19px',
              color: 'var(--token-gold-text)',
            }}
          >
            {hero.scrollCueText}
          </span>
          <ArrowDown
            className="h-3.5 w-3.5"
            style={{ color: 'var(--token-gold-text)' }}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </motion.div>
      </motion.div>

      {/* Layer 8: Soft Drifting Rose Petals */}
      <RosePetalsOverlay active={entered} />

      {/* Bottom Ivory Blend Lip into Blessings Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14"
        style={{
          zIndex: 29,
          background: 'linear-gradient(180deg, rgba(255,254,250,0) 0%, #fffefa 100%)',
        }}
      />
    </section>
  );
};
