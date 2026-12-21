import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SOUTH_WEDDING_DATA } from '../../data/southWeddingData';

interface SouthCoverVeilProps {
  isOpen: boolean;
  onEnter: () => void;
}

/**
 * Fullscreen South Indian editorial cover overlay (#fw-cover).
 * Features a blurred atmospheric backdrop on desktop viewports around a crisp 9:16
 * cultural flatlay canvas with dynamic typography bound to southWeddingData.
 */
export const SouthCoverVeil: React.FC<SouthCoverVeilProps> = ({ isOpen, onEnter }) => {
  const { cover } = SOUTH_WEDDING_DATA;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="south-cover-veil"
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: '#ecdfc2' }}
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Cover"
        >
          {/* Ambient Blurred Backdrop Halo on Wide Screens */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-[-60px] hidden sm:block"
            style={{
              backgroundImage: `url(${cover.posterBackgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'blur(28px) brightness(0.92) saturate(1.1)',
            }}
          />

          {/* Centered Crisp 9:16 Cover Poster Frame */}
          <div
            onClick={onEnter}
            className="relative flex h-[100dvh] w-full max-w-[430px] cursor-pointer items-center justify-center shadow-[0_24px_80px_rgba(37,26,24,0.35)] sm:h-[min(96dvh,820px)] sm:aspect-[9/16] sm:w-auto sm:rounded-[4px]"
          >
            <img
              src={cover.posterBackgroundImage}
              alt="South Indian traditional wedding invitation cover flatlay with brass urli, oil lamp, jasmine garlands, sugarcane, and turmeric"
              className="h-full w-full object-cover select-none"
            />

            {/* Dynamic Typography Safely Inset Inside the Deckled Cream Parchment */}
            <div
              className="absolute flex flex-col items-center justify-between text-center select-none"
              style={{
                top: '23.8%',
                bottom: '18.2%',
                left: '18.5%',
                right: '17%',
              }}
            >
              {/* Top Invocation & Floral Motif */}
              <div className="flex flex-col items-center gap-1.5 pt-1">
                <p
                  className="font-semibold uppercase tracking-[0.16em]"
                  style={{
                    fontFamily: 'var(--font-door)',
                    fontSize: 'clamp(9px, 2.3vw, 11px)',
                    color: '#5c2d01',
                  }}
                >
                  {cover.topLeadLine}
                </p>

                {/* Crisp Deep Crimson Sacred Lotus Emblem */}
                <svg
                  viewBox="0 0 48 32"
                  className="my-0.5 h-6 w-9"
                  aria-hidden="true"
                  fill="none"
                >
                  <path
                    d="M24 3C26.5 9 27 16 24 22C21 16 21.5 9 24 3Z"
                    stroke="#80191b"
                    strokeWidth="1.3"
                    fill="#80191b"
                    fillOpacity="0.14"
                  />
                  <path
                    d="M24 22C19 16 14 11 11 6C15 11 18 17 21 23"
                    stroke="#80191b"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M24 22C29 16 34 11 37 6C33 11 30 17 27 23"
                    stroke="#80191b"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M20 23C14 20 8 16 5 12C9 17 13 21 18 24"
                    stroke="#80191b"
                    strokeWidth="1.1"
                  />
                  <path
                    d="M28 23C34 20 40 16 43 12C39 17 35 21 30 24"
                    stroke="#80191b"
                    strokeWidth="1.1"
                  />
                  <path d="M12 26.5H36" stroke="#80191b" strokeWidth="1" strokeLinecap="round" />
                </svg>
              </div>

              {/* Couple Names */}
              <div className="my-auto flex flex-col items-center leading-none">
                <span
                  className="font-bold uppercase tracking-[0.06em]"
                  style={{
                    fontFamily: 'var(--font-editorial)',
                    fontSize: 'clamp(28px, 6.8vw, 38px)',
                    lineHeight: 0.96,
                    color: '#80191b',
                  }}
                >
                  {cover.groomCoverName}
                </span>
                <span
                  className="my-0.5 italic"
                  style={{
                    fontFamily: 'var(--font-editorial)',
                    fontSize: 'clamp(20px, 4.8vw, 26px)',
                    color: '#80191b',
                  }}
                >
                  {cover.connectorSymbol}
                </span>
                <span
                  className="font-bold uppercase tracking-[0.06em]"
                  style={{
                    fontFamily: 'var(--font-editorial)',
                    fontSize: 'clamp(28px, 6.8vw, 38px)',
                    lineHeight: 0.96,
                    color: '#80191b',
                  }}
                >
                  {cover.brideCoverName}
                </span>

                <p
                  className="mt-2.5 whitespace-pre-line font-semibold uppercase tracking-[0.14em]"
                  style={{
                    fontFamily: 'var(--font-door)',
                    fontSize: 'clamp(9px, 2.2vw, 10.5px)',
                    lineHeight: 1.35,
                    color: '#4a1c17',
                  }}
                >
                  {cover.inviteLine}
                </p>

                {/* Date & Venue Split Metadata */}
                <div className="mt-2.5 flex items-center justify-center gap-3.5 border-y border-[#80191b]/25 px-3 py-1.5">
                  <div className="text-center leading-tight">
                    <div
                      className="font-bold"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(11px, 2.8vw, 13px)',
                        color: '#5c2d01',
                      }}
                    >
                      {cover.datesLineTop}
                    </div>
                    <div
                      className="italic"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(10px, 2.5vw, 12px)',
                        color: '#80191b',
                      }}
                    >
                      {cover.datesLineBottom}
                    </div>
                  </div>
                  <div className="h-6 w-[1px] bg-[#80191b]/30" />
                  <div className="text-center leading-tight">
                    <div
                      className="font-semibold uppercase tracking-[0.12em]"
                      style={{
                        fontFamily: 'var(--font-door)',
                        fontSize: 'clamp(8px, 2vw, 9.5px)',
                        color: '#6b3e26',
                      }}
                    >
                      {cover.venueLabel}
                    </div>
                    <div
                      className="font-bold tracking-[0.08em]"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(11px, 2.8vw, 13px)',
                        color: '#5c2d01',
                      }}
                    >
                      {cover.venueValue}
                    </div>
                  </div>
                </div>
              </div>

              {/* Miniature Terracotta South Temple Line Art Vignette & CTA Pill */}
              <div className="flex w-full flex-col items-center gap-1.5 pb-0.5">
                <svg
                  viewBox="0 0 180 68"
                  className="h-12 w-36 opacity-85"
                  aria-hidden="true"
                  fill="none"
                >
                  {/* Terracotta South Temple Silhouette & Coconut Palms */}
                  <g stroke="#b25842" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
                    {/* Left Palm */}
                    <path d="M24 62 Q22 44 26 28" />
                    <path d="M26 28 Q14 25 8 31 M26 28 Q15 19 10 15 M26 28 Q26 16 32 13 M26 28 Q37 22 42 29" />
                    {/* Right Palm */}
                    <path d="M156 62 Q158 44 154 28" />
                    <path d="M154 28 Q166 25 172 31 M154 28 Q165 19 170 15 M154 28 Q154 16 148 13 M154 28 Q143 22 138 29" />
                    {/* Central Tiered Gopuram Line Art */}
                    <rect x="66" y="45" width="48" height="17" fill="#b25842" fillOpacity="0.09" />
                    <rect x="83" y="49" width="14" height="13" />
                    <rect x="70" y="37" width="40" height="8" />
                    <rect x="74" y="29" width="32" height="8" />
                    <rect x="78" y="22" width="24" height="7" />
                    <rect x="82" y="15" width="16" height="7" />
                    <path d="M82 15 Q90 8 98 15" />
                    <path d="M86 10 V7 M90 10 V6 M94 10 V7" />
                    {/* Courtyard Baseline */}
                    <path d="M40 62 H140" />
                  </g>
                </svg>

                <p
                  className="font-semibold uppercase tracking-[0.14em]"
                  style={{
                    fontFamily: 'var(--font-door)',
                    fontSize: 'clamp(7.5px, 1.8vw, 9px)',
                    color: '#6e2722',
                  }}
                >
                  {cover.pillarsTagline}
                </p>

                <p
                  className="font-bold uppercase tracking-[0.1em]"
                  style={{
                    fontFamily: 'var(--font-door)',
                    fontSize: 'clamp(8.5px, 2.1vw, 10px)',
                    color: '#4a1c17',
                  }}
                >
                  {cover.closingLine}
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEnter();
                  }}
                  className="mt-1 inline-flex min-h-[38px] items-center gap-2 rounded-full border-[1.5px] px-5 py-1.5 text-xs font-medium tracking-[0.06em] shadow-sm transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
                  style={{
                    backgroundColor: '#f8f1dc',
                    borderColor: '#334b47',
                    color: '#334b47',
                    fontFamily: 'var(--font-display)',
                  }}
                >
                  <span>{cover.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
