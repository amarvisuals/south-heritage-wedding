import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { SOUTH_WEDDING_DATA } from '../data/southWeddingData';
import { templeChimeEngine } from '../lib/audioEngine';

interface MusicPlayerContextValue {
  isPlaying: boolean;
  hasInteracted: boolean;
  toggleMusic: () => void;
  startMusicFromEnter: () => void;
}

const MusicPlayerContext = createContext<MusicPlayerContextValue>({
  isPlaying: false,
  hasInteracted: false,
  toggleMusic: () => undefined,
  startMusicFromEnter: () => undefined,
});

export function MusicPlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const audio = new Audio(SOUTH_WEDDING_DATA.audio.src);
    audio.loop = true;
    audio.volume = 0.42;
    audio.preload = 'metadata';
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const startMusicFromEnter = useCallback(() => {
    setHasInteracted(true);
    templeChimeEngine.playEntranceBlessingChime();
    const audio = audioRef.current;
    if (!audio) return;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, []);

  const toggleMusic = useCallback(() => {
    setHasInteracted(true);
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [isPlaying]);

  return (
    <MusicPlayerContext.Provider
      value={{
        isPlaying,
        hasInteracted,
        toggleMusic,
        startMusicFromEnter,
      }}
    >
      {children}
    </MusicPlayerContext.Provider>
  );
}

export function useMusicPlayer() {
  return useContext(MusicPlayerContext);
}
