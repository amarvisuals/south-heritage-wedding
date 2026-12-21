import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { SOUTH_WEDDING_DATA } from '../../data/southWeddingData';
import { CelebrationDoorEvent } from '../../data/southWeddingData.types';

interface CarvedDoorCardProps {
  event: CelebrationDoorEvent;
  index: number;
}

const CarvedDoorCard: React.FC<CarvedDoorCardProps> = ({ event, index }) => {
  const { celebrations } = SOUTH_WEDDING_DATA;
  const cardRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(cardRef, { amount: 0.42, once: true });
  const [isOpen, setIsOpen] = useState(false);

  // Open doors smoothly when scrolled into center viewport, also clickable anytime!
  useEffect(() => {
    if (inView) {
      const timer = window.setTimeout(() => {
        setIsOpen(true);
      }, 160);
      return () => window.clearTimeout(timer);
    }
  }, [inView]);

  const { left, top, width, height } = celebrations.portalRectPct;

  return (
    <motion.div
      ref={cardRef}
      data-testid={`door-card-${event.id}`}
      data-door-open={isOpen ? 'true' : 'false'}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay: Math.min(index * 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-[92%] max-w-[388px]"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={`${event.title.replace('\n', ' ')} — ${event.dateDisplay}, ${event.timeDisplay}, ${event.venueDisplay}. Activate to ${isOpen ? 'close' : 'open'} wooden temple doors.`}
        className="group relative block w-full cursor-pointer border-0 bg-transparent p-0 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5c2d01]"
      >
        {/* 1. Inner Portal Scene + Copy + 3D Hinged Door Leaves Positioned Precisely Inside Carved Jamb */}
        <div
          className="door-perspective absolute overflow-hidden bg-[#2b1509]"
          style={{
            left: `${left - 0.5}%`,
            top: `${top - 0.4}%`,
            width: `${width + 1.0}%`,
            height: `${height + 0.8}%`,
            zIndex: 8,
          }}
        >
          {/* Painted Event Venue Background */}
          <motion.img
            src={event.sceneImage}
            alt={event.altText}
            loading="lazy"
            animate={{ scale: isOpen ? 1 : 1.08 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover select-none"
          />

          {/* Event Copy Inside Upper Pastel Sky Band */}
          <motion.div
            animate={{
              opacity: isOpen ? 1 : 0.15,
              y: isOpen ? 0 : 8,
            }}
            transition={{ duration: 0.8, delay: isOpen ? 0.22 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-1.5 top-[4.5%] flex flex-col items-center px-1 text-center"
            style={{
              textShadow: '0 1px 6px rgba(255, 250, 244, 0.85)',
            }}
          >
            <h3
              className="whitespace-pre-line font-bold"
              style={{
                fontFamily: 'var(--font-door)',
                fontSize: 'clamp(21px, 5.8vw, 28px)',
                lineHeight: '1.03',
                color: 'var(--token-door-title)',
              }}
            >
              {event.title}
            </h3>

            <div
              className="mt-1 font-bold"
              style={{
                fontFamily: 'var(--font-door)',
                fontSize: 'clamp(15px, 4.1vw, 20px)',
                lineHeight: '1.12',
                color: 'var(--token-door-title)',
              }}
            >
              {event.dateDisplay}
            </div>

            <div
              className="mt-0.5 font-normal"
              style={{
                fontFamily: 'var(--font-door)',
                fontSize: 'clamp(11px, 2.9vw, 13.5px)',
                lineHeight: '1.26',
                color: 'var(--token-door-meta)',
              }}
            >
              <div>{event.timeDisplay}</div>
              <div>{event.venueDisplay}</div>
            </div>
          </motion.div>

          {/* Inner Architectural Shadow Depth While Opening */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: isOpen ? 0 : 0.45 }}
            transition={{ duration: 0.9 }}
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow: 'inset 0 0 28px rgba(24, 10, 4, 0.82)',
            }}
          />

          {/* 3D Left Carved Teakwood Door Leaf */}
          <motion.div
            data-testid={`door-left-leaf-${event.id}`}
            initial={false}
            animate={{
              rotateY: isOpen ? -104 : 0,
              filter: isOpen ? 'brightness(0.76)' : 'brightness(1)',
            }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            className="door-leaf-3d absolute bottom-0 left-0 top-0 w-1/2"
            style={{ transformOrigin: 'left center', zIndex: 14 }}
          >
            <img
              src={celebrations.doorLeafLeftImage}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-fill select-none shadow-[4px_0_16px_rgba(20,8,2,0.55)]"
            />
          </motion.div>

          {/* 3D Right Carved Teakwood Door Leaf */}
          <motion.div
            data-testid={`door-right-leaf-${event.id}`}
            initial={false}
            animate={{
              rotateY: isOpen ? 104 : 0,
              filter: isOpen ? 'brightness(0.76)' : 'brightness(1)',
            }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            className="door-leaf-3d absolute bottom-0 right-0 top-0 w-1/2"
            style={{ transformOrigin: 'right center', zIndex: 14 }}
          >
            <img
              src={celebrations.doorLeafRightImage}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-fill select-none shadow-[-4px_0_16px_rgba(20,8,2,0.55)]"
            />
          </motion.div>
        </div>

        {/* 2. Foreground Sculpted Gaja-Lakshmi Arch Frame Overlay (Hollow Center + Exterior) */}
        <img
          src={celebrations.frameImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none relative block w-full select-none drop-shadow-[0_14px_24px_rgba(52,24,6,0.32)]"
          style={{ zIndex: 20 }}
        />
      </button>
    </motion.div>
  );
};

/**
 * "A Journey of Celebration" warm ochre sandstone wall housing all 5 vertical
 * interactive carved Gaja-Lakshmi temple door ceremonies.
 */
export const CelebrationDoorsSection: React.FC = () => {
  const { celebrations } = SOUTH_WEDDING_DATA;

  return (
    <section
      aria-label="Wedding Ceremonies and Save the Dates"
      className="sandstone-ochre-wall relative w-full pb-24 pt-14"
    >
      {/* Editorial Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75 }}
        className="px-5 pb-10 pt-2 text-center"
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
          {celebrations.heading}
        </h2>
        <div
          className="mt-2 font-medium"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '15px',
            lineHeight: '1.4',
            color: 'var(--token-umber-ink)',
          }}
        >
          {celebrations.subheadingPrimary}
        </div>
        <p
          className="mt-0.5 font-normal"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '13px',
            lineHeight: '1.45',
            color: 'var(--token-umber-ink)',
          }}
        >
          {celebrations.subheadingSecondary}
        </p>
      </motion.div>

      {/* Stack of 5 Interactive Carved Teakwood Gaja-Lakshmi Event Doors */}
      <div className="flex flex-col gap-11">
        {celebrations.events.map((event, idx) => (
          <CarvedDoorCard key={event.id} event={event} index={idx} />
        ))}
      </div>
    </section>
  );
};
