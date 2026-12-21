import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SOUTH_WEDDING_DATA } from '../../data/southWeddingData';
import { calculateCountdownSnapshot, CountdownSnapshot } from '../../utils/timezone';

interface RollingDigitSlotProps {
  digit: string;
}

/**
 * Exact spring blur-rolling digit slot matching the extracted motion spec:
 * initial: { y: '-60%', opacity: 0, filter: 'blur(6px)' }
 * animate: { y: '0%', opacity: 1, filter: 'blur(0px)' }
 * exit:    { y: '60%', opacity: 0, filter: 'blur(6px)' }
 * transition: spring(stiffness: 450, damping: 35, mass: 1)
 */
const RollingDigitSlot: React.FC<RollingDigitSlotProps> = ({ digit }) => (
  <span
    className="relative inline-flex justify-center overflow-hidden align-top"
    style={{ width: '0.64em', height: '1.12em' }}
  >
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={digit}
        initial={{ y: '-60%', opacity: 0, filter: 'blur(6px)' }}
        animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
        exit={{ y: '60%', opacity: 0, filter: 'blur(6px)' }}
        transition={{ type: 'spring', stiffness: 450, damping: 35, mass: 1 }}
        className="inline-block will-change-transform"
      >
        {digit}
      </motion.span>
    </AnimatePresence>
  </span>
);

interface CountdownUnitProps {
  value: string;
  label: string;
}

const CountdownUnit: React.FC<CountdownUnitProps> = ({ value, label }) => {
  const chars = value.split('');

  return (
    <div className="flex flex-col items-center">
      <div
        className="flex items-center justify-center font-bold tracking-[-0.04em]"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(34px, 10vw, 52px)',
          lineHeight: 1.05,
          color: 'var(--token-countdown-num)',
        }}
      >
        {chars.map((char, idx) => (
          <RollingDigitSlot key={`${label}-${chars.length}-${idx}`} digit={char} />
        ))}
      </div>
      <span
        className="mt-1 font-semibold uppercase tracking-[1px]"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '10px',
          lineHeight: '14px',
          color: 'var(--token-countdown-num)',
        }}
      >
        {label}
      </span>
    </div>
  );
};

/**
 * Ceremonial Gathbandhan Silk Knot bridging the ochre wall into the cream finale,
 * followed by "The countdown begins", subtle elephant medallion line-art,
 * live Space Mono blur-rolling countdown, and the tranquil Nalukettu Courtyard Finale.
 */
export const GathbandhanCountdownSection: React.FC = () => {
  const { countdown } = SOUTH_WEDDING_DATA;
  const [snapshot, setSnapshot] = useState<CountdownSnapshot>(() =>
    calculateCountdownSnapshot(countdown.targetIsoString),
  );

  useEffect(() => {
    const tick = () => {
      setSnapshot(calculateCountdownSnapshot(countdown.targetIsoString));
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [countdown.targetIsoString]);

  return (
    <section
      aria-label="Wedding Countdown and Courtyard Finale"
      className="relative w-full"
      style={{
        background:
          'linear-gradient(180deg, #fffcf4 0%, #fbf5e9 52%, #f7eedf 100%)',
      }}
    >
      {/* Top Curved Warm Sandstone Lip Overlapping Beneath the Gathbandhan Knot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-14 h-16"
        style={{
          background:
            'linear-gradient(180deg, rgba(207,161,111,1) 0%, rgba(255,252,244,0) 100%)',
        }}
      />

      {/* Overlapping Ceremonial Silk Gathbandhan Knot */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 -mt-16 flex justify-center px-6 pt-2"
      >
        <img
          src={countdown.gathbandhanCutoutImage}
          alt="Ceremonial crimson silk and turmeric-gold wedding Gathbandhan knot"
          className="w-[248px] max-w-[65%] select-none object-contain drop-shadow-[0_14px_26px_rgba(95,37,15,0.22)]"
        />
      </motion.div>

      {/* Countdown Content + Delicate Background Gold Line-Art Royal Elephant Medallion */}
      <div className="relative px-6 pb-8 pt-6 text-center">
        {/* Faint Sacred Gold Royal Elephant Scalloped Medallion */}
        <svg
          viewBox="0 0 220 220"
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-4 h-52 w-52 -translate-x-1/2 select-none opacity-35"
          fill="none"
        >
          <g stroke="#c9a45c" strokeWidth="0.9">
            <circle cx="110" cy="110" r="88" strokeDasharray="3 3" />
            <circle cx="110" cy="110" r="76" />
            {/* 16 scalloped petal lobes around halo */}
            {Array.from({ length: 16 }).map((_, i) => {
              const angle = (i * 22.5 * Math.PI) / 180;
              const cx = 110 + Math.cos(angle) * 95;
              const cy = 110 + Math.sin(angle) * 95;
              return <circle key={i} cx={cx} cy={cy} r="7" strokeOpacity="0.65" />;
            })}
            {/* Ceremonial Elephant Silhouette Outline inside circle */}
            <path
              d="M72 135 V105 C72 86, 86 76, 108 76 C128 76, 142 88, 144 106 C146 116, 152 124, 158 122 C161 121, 161 116, 157 115 C154 114, 154 110, 159 110 C165 110, 167 122, 160 128 C151 134, 141 124, 138 115 L136 135 H124 V117 H98 V135 H86 V118 H78 V135 Z"
              fill="#c9a45c"
              fillOpacity="0.06"
            />
            {/* Caparison Cloth & Tusk */}
            <path d="M90 80 H124 L126 106 H88 Z" />
            <path d="M140 107 C148 112, 152 108, 153 103" />
            <circle cx="136" cy="95" r="1.4" fill="#c9a45c" />
          </g>
        </svg>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="relative z-10 flex flex-col items-center"
        >
          <h2
            className="font-medium tracking-[-0.01em]"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 7.6vw, 32px)',
              lineHeight: '1.15',
              color: 'var(--token-umber-ink)',
            }}
          >
            {countdown.heading}
          </h2>

          <p
            className="mt-3 max-w-[340px] font-normal leading-[1.6]"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '15.5px',
              color: 'var(--token-umber-ink)',
            }}
          >
            {countdown.bodyParagraph}
          </p>

          {/* Horizontal Hairline + 4-Point Sparkle Star Divider */}
          <div className="my-6 flex w-full max-w-[310px] items-center gap-3">
            <div className="h-[1px] flex-1 bg-[#5f250f]/25" />
            <span
              aria-hidden="true"
              className="text-sm leading-none"
              style={{ color: 'var(--token-umber-ink)' }}
            >
              ✦
            </span>
            <div className="h-[1px] flex-1 bg-[#5f250f]/25" />
          </div>

          {/* Live Space Mono Spring-Blurred Countdown Timer */}
          <div
            data-testid="live-countdown-grid"
            className="grid w-full max-w-[380px] grid-cols-4 gap-1 sm:gap-2"
          >
            <CountdownUnit value={snapshot.days} label="DAYS" />
            <CountdownUnit value={snapshot.hours} label="HOURS" />
            <CountdownUnit value={snapshot.minutes} label="MINUTES" />
            <CountdownUnit value={snapshot.seconds} label="SECONDS" />
          </div>

          {snapshot.isPast && (
            <p
              className="mt-4 font-medium italic"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '14px',
                color: 'var(--token-umber-ink)',
              }}
            >
              Happily Celebrated — With Eternal Gratitude &amp; Love
            </p>
          )}
        </motion.div>
      </div>

      {/* Serene South Indian Nalukettu Veranda Courtyard Finale */}
      <div
        className="relative -mt-6 w-full overflow-hidden"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 14%, black 100%)',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 14%, black 100%)',
        }}
      >
        <img
          src={countdown.nalukettuCourtyardImage}
          alt="Traditional South Indian tiled-roof Nalukettu courtyard adorned with marigold garlands, banana trees, oil lamps, and musicians"
          className="block w-full select-none object-cover"
          loading="lazy"
        />
      </div>
    </section>
  );
};
