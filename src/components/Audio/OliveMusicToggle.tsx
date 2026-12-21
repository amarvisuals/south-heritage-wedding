import React from 'react';
import { SOUTH_WEDDING_DATA } from '../../data/southWeddingData';
import { useMusicPlayer } from '../../hooks/useMusicPlayer';

/**
 * Floating bottom-right olive-green 52x52 circle audio control button matching
 * rgb(101, 118, 5) with subtle semi-transparent white rim & soft shadow.
 */
export const OliveMusicToggle: React.FC = () => {
  const { isPlaying, toggleMusic } = useMusicPlayer();
  const { audio } = SOUTH_WEDDING_DATA;

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-label={isPlaying ? audio.toggleAriaLabelPause : audio.toggleAriaLabelPlay}
      aria-pressed={isPlaying}
      data-testid="music-toggle-button"
      className="fixed bottom-5 right-5 z-40 flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fffefa]"
      style={{
        backgroundColor: 'var(--token-olive-btn)',
        border: '1.5px solid rgba(255, 255, 255, 0.62)',
        boxShadow: '0 6px 18px rgba(0, 0, 0, 0.28)',
        color: '#ffffff',
      }}
    >
      {isPlaying ? (
        <span className="flex h-5 items-center gap-[3.5px]" aria-hidden="true">
          <span className="eq-bar-1 w-[2.5px] rounded-full bg-white" />
          <span className="eq-bar-2 w-[2.5px] rounded-full bg-white" />
          <span className="eq-bar-3 w-[2.5px] rounded-full bg-white" />
        </span>
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18V5l10-2v13" />
          <circle cx="6.5" cy="18.5" r="2.5" />
          <circle cx="16.5" cy="16.5" r="2.5" />
        </svg>
      )}
    </button>
  );
};
