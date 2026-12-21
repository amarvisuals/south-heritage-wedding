import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SOUTH_WEDDING_DATA } from './data/southWeddingData';
import { MusicPlayerProvider, useMusicPlayer } from './hooks/useMusicPlayer';
import { SouthCoverVeil } from './components/Cover/SouthCoverVeil';
import { SouthHeroSection } from './components/Hero/SouthHeroSection';
import { FamilyBlessingsSection } from './components/Blessings/FamilyBlessingsSection';
import { CelebrationDoorsSection } from './components/Events/CelebrationDoorsSection';
import { GathbandhanCountdownSection } from './components/Countdown/GathbandhanCountdownSection';
import { OliveMusicToggle } from './components/Audio/OliveMusicToggle';

const SouthWeddingExperienceShell: React.FC = () => {
  const [coverOpen, setCoverOpen] = useState(true);
  const { startMusicFromEnter } = useMusicPlayer();

  useEffect(() => {
    document.title = SOUTH_WEDDING_DATA.meta.pageTitle;
  }, []);

  // Lock background page scroll cleanly while the fullscreen editorial cover is open
  useEffect(() => {
    if (coverOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [coverOpen]);

  const handleEnterInvitation = () => {
    setCoverOpen(false);
    startMusicFromEnter();
  };

  return (
    <div className="min-h-screen w-full bg-white">
      <SouthCoverVeil isOpen={coverOpen} onEnter={handleEnterInvitation} />

      <main className="south-invite-column">
        <SouthHeroSection entered={!coverOpen} />
        <FamilyBlessingsSection />
        <CelebrationDoorsSection />
        <GathbandhanCountdownSection />
      </main>

      {!coverOpen && <OliveMusicToggle />}
    </div>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="never">
      <MusicPlayerProvider>
        <SouthWeddingExperienceShell />
      </MusicPlayerProvider>
    </MotionConfig>
  );
}

export default App;
