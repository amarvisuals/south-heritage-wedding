import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SOUTH_WEDDING_DATA } from '../../data/southWeddingData';

/**
 * Family Blessing Arch Parchment Card flanked by scroll-fanning tropical banana leaves,
 * flowing seamlessly into the illustrated Peacock Garden Terrace Bridge.
 */
export const FamilyBlessingsSection: React.FC = () => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { blessings } = SOUTH_WEDDING_DATA;
  const { bride, groom } = blessings;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  // Subtle outward fanning leaf sway as guest scrolls past the blessing arch
  const leafLeftRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-2, -11, -18]);
  const leafRightRotate = useTransform(scrollYProgress, [0, 0.5, 1], [2, 11, 18]);
  const leafLeftX = useTransform(scrollYProgress, [0, 0.5, 1], [6, -6, -14]);
  const leafRightX = useTransform(scrollYProgress, [0, 0.5, 1], [-6, 6, 14]);
  const leafY = useTransform(scrollYProgress, [0, 1], [20, -24]);

  return (
    <section
      aria-label="Family Blessings and Couple Lineage"
      className="relative w-full pt-8"
      style={{
        background: 'linear-gradient(180deg, #fffefa 0%, #fffefa 82%, #cfa16f 100%)',
      }}
    >
      {/* Container holding Scalloped Card + Fanning Flanking Banana Leaves */}
      <div
        ref={cardRef}
        className="relative mx-auto flex w-full items-center justify-center px-4 pb-8 pt-2"
      >
        {/* Left Fanning Banana Leaves */}
        <motion.img
          src={blessings.bananaLeafLeftImage}
          alt=""
          aria-hidden="true"
          style={{
            rotate: leafLeftRotate,
            x: leafLeftX,
            y: leafY,
            transformOrigin: '80% 85%',
            zIndex: 4,
          }}
          className="pointer-events-none absolute -left-8 top-4 w-[138px] max-w-[34%] select-none object-contain will-change-transform"
        />

        {/* Right Fanning Banana Leaves */}
        <motion.img
          src={blessings.bananaLeafRightImage}
          alt=""
          aria-hidden="true"
          style={{
            rotate: leafRightRotate,
            x: leafRightX,
            y: leafY,
            transformOrigin: '20% 85%',
            zIndex: 4,
          }}
          className="pointer-events-none absolute -right-8 top-4 w-[138px] max-w-[34%] select-none object-contain will-change-transform"
        />

        {/* Central Cusped Scalloped Gold Arch Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[336px] px-5 pb-8 pt-10 text-center"
          style={{ zIndex: 10 }}
        >
          {/* Custom Cusped Arch SVG Frame matching double warm-gold hairline + trefoil peak */}
          <svg
            viewBox="0 0 340 540"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_10px_28px_rgba(95,37,15,0.08)]"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="parchment-arch-bg" cx="50%" cy="42%" r="65%">
                <stop offset="0%" stopColor="#fffcf4" />
                <stop offset="68%" stopColor="#f9f0de" />
                <stop offset="100%" stopColor="#f3e2c4" />
              </radialGradient>
            </defs>
            {/* Outer Cusped Mughal/South Arch Path */}
            <path
              d="
                M 170 8
                C 178 24, 198 30, 222 32
                C 242 34, 260 44, 272 58
                C 292 64, 312 82, 318 104
                C 328 118, 330 138, 330 162
                V 502
                Q 330 524, 308 524
                H 32
                Q 10 524, 10 502
                V 162
                C 10 138, 12 118, 22 104
                C 28 82, 48 64, 68 58
                C 80 44, 98 34, 118 32
                C 142 30, 162 24, 170 8 Z
              "
              fill="url(#parchment-arch-bg)"
              stroke="#c9a45c"
              strokeWidth="2.2"
            />
            {/* Inner Parallel Hairline */}
            <path
              d="
                M 170 16
                C 177 31, 196 37, 219 39
                C 238 41, 255 50, 266 64
                C 285 70, 304 86, 310 107
                C 320 120, 322 139, 322 163
                V 500
                Q 322 516, 306 516
                H 34
                Q 18 516, 18 500
                V 163
                C 18 139, 20 120, 30 107
                C 36 86, 55 70, 74 64
                C 85 50, 102 41, 121 39
                C 144 37, 163 31, 170 16 Z
              "
              fill="none"
              stroke="#c9a45c"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            {/* Top Trefoil Finial Accent Below Peak */}
            <g transform="translate(170, 34)" fill="#c9a45c">
              <path d="M0 -8 C3 -4, 3 0, 0 3 C-3 0, -3 -4, 0 -8 Z" />
              <path d="M-2 0 C-7 -4, -10 -2, -8 2 C-5 3, -3 2, -2 0 Z" />
              <path d="M2 0 C7 -4, 10 -2, 8 2 C5 3, 3 2, 2 0 Z" />
            </g>
          </svg>

          {/* Card Content */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Minimal Olive-Green Ganesha Emblem + Tiny Rose Accent */}
            <div className="relative mb-3 mt-1 flex items-center justify-center">
              <svg
                viewBox="0 0 64 64"
                className="h-11 w-11"
                aria-label="Sacred Ganesha Emblem"
                fill="none"
              >
                {/* Crown */}
                <path
                  d="M25 14 L32 6 L39 14 M22 18 H42"
                  stroke="#5d6e22"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Ears */}
                <path
                  d="M21 20 C12 20, 10 31, 17 35 C20 36, 22 33, 22 29"
                  stroke="#5d6e22"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M43 20 C52 20, 54 31, 47 35 C44 36, 42 33, 42 29"
                  stroke="#5d6e22"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Forehead & Curving Trunk */}
                <path
                  d="M23 20 C26 17, 38 17, 41 20 C42 27, 36 30, 34 36 C32 42, 34 49, 41 49 C44 49, 45 46, 43 44"
                  stroke="#5d6e22"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Tilak */}
                <path
                  d="M32 21 V26 M29 22 C31 24, 33 24, 35 22"
                  stroke="#8b9c38"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                {/* Subtle Eyes */}
                <circle cx="27" cy="27" r="1.2" fill="#5d6e22" />
                <circle cx="37" cy="27" r="1.2" fill="#5d6e22" />
              </svg>
              {/* Tiny Pink Floral Tilak Dot Accent */}
              <span
                aria-hidden="true"
                className="absolute top-[11px] h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: '#d46b7d' }}
              />
            </div>

            {/* Bride Parents */}
            <div
              className="font-bold leading-[1.38]"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '13px',
                color: 'var(--token-ochre-ink)',
              }}
            >
              <div>{bride.motherName}</div>
              <div>{bride.fatherName}</div>
            </div>

            {/* Formal Invitation Line */}
            <p
              className="mt-2.5 max-w-[235px] font-bold italic leading-[1.4]"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '12.5px',
                color: 'var(--token-umber-ink)',
              }}
            >
              {blessings.invitationLine}
            </p>

            {/* Bride Name Lockup: Chi. Sou. DRASHTI */}
            <div className="mt-3 flex flex-col items-center">
              <div className="flex items-baseline gap-1">
                <span
                  className="font-semibold italic"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '13px',
                    color: 'rgba(171, 86, 38, 0.85)',
                  }}
                >
                  {bride.formalTitlePrefix}
                </span>
                <span
                  className="font-bold uppercase tracking-[0.02em]"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '33px',
                    lineHeight: '35px',
                    color: 'rgba(171, 86, 38, 0.72)',
                  }}
                >
                  {bride.formalUpperName}
                </span>
              </div>

              <div
                className="mt-1 font-semibold italic leading-[1.35]"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '10px',
                  color: 'var(--token-umber-ink)',
                }}
              >
                <div>{bride.paternalLineage}</div>
                <div>{bride.maternalLineage}</div>
              </div>
            </div>

            {/* Central Editorial Ampersand */}
            <span
              className="my-2 font-bold leading-none"
              style={{
                fontFamily: 'var(--font-editorial)',
                fontSize: '31px',
                color: 'rgba(171, 86, 38, 0.72)',
              }}
            >
              &amp;
            </span>

            {/* Groom Name Lockup: Chi. AKASH */}
            <div className="flex flex-col items-center">
              <div className="flex items-baseline gap-1">
                <span
                  className="font-semibold italic"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '13px',
                    color: 'rgba(171, 86, 38, 0.85)',
                  }}
                >
                  {groom.formalTitlePrefix}
                </span>
                <span
                  className="font-bold uppercase tracking-[0.02em]"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '33px',
                    lineHeight: '35px',
                    color: 'rgba(171, 86, 38, 0.72)',
                  }}
                >
                  {groom.formalUpperName}
                </span>
              </div>

              {groom.relationLabel && (
                <div
                  className="mt-2 font-semibold italic"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '10.5px',
                    color: 'var(--token-umber-ink)',
                  }}
                >
                  {groom.relationLabel}
                </div>
              )}

              <div
                className="mt-0.5 font-bold leading-[1.38]"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '13px',
                  color: 'var(--token-ochre-ink)',
                }}
              >
                <div>{groom.motherName}</div>
                <div>{groom.fatherName}</div>
              </div>

              <div
                className="mt-1 font-semibold italic leading-[1.35]"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '10px',
                  color: 'var(--token-umber-ink)',
                }}
              >
                <div>{groom.paternalLineage}</div>
                <div>{groom.maternalLineage}</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Seamless Illustrated Peacock Garden Bridge Transition into Ochre Events Wall */}
      <div
        className="relative -mb-6 -mt-10 w-full"
        style={{
          zIndex: 6,
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 85%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, black 0%, black 85%, transparent 100%)',
        }}
      >
        <img
          src={blessings.peacockBridgeImage}
          alt="Sandstone terrace bridge with domed chhatri pavilions and twin peacocks overlooking tropical flowers"
          className="block w-full select-none object-cover"
          loading="lazy"
        />
      </div>
    </section>
  );
};
