import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ImagesProvider } from './context/ImagesContext';
import EnvelopeGate from './components/EnvelopeGate';
import FloatingControls from './components/FloatingControls';
import AmbientPetals from './components/AmbientPetals';
import GanpatiHero from './components/GanpatiHero';
import CoupleReveal from './components/CoupleReveal';
import SaveTheDate from './components/SaveTheDate';
import CoupleGallery from './components/CoupleGallery';
import EventsTimeline from './components/EventsTimeline';
import VenuesSection from './components/VenuesSection';
import ClosingWreath from './components/ClosingWreath';
import AdminPanel from './components/AdminPanel';

function InvitationApp() {
  const isAdminRoute =
    typeof window !== 'undefined' &&
    /^\/admin(\/|$)/.test(window.location.pathname);

  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicAvailable, setMusicAvailable] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (isAdminRoute) return;
    const audio = new Audio('/music/wedding.mp3');
    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = 'metadata';

    const onCanPlay = () => {
      audioRef.current = audio;
      setMusicAvailable(true);
    };
    const onError = () => {
      setMusicAvailable(false);
    };

    audio.addEventListener('canplaythrough', onCanPlay, { once: true });
    audio.addEventListener('error', onError, { once: true });

    return () => {
      audio.pause();
      audio.removeEventListener('canplaythrough', onCanPlay);
      audio.removeEventListener('error', onError);
    };
  }, [isAdminRoute]);

  useEffect(() => {
    if (isAdminRoute || opened) {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    } else {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [opened, isAdminRoute]);

  const handleOpen = () => {
    setOpened(true);
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setMusicPlaying(true))
        .catch(() => setMusicPlaying(false));
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (musicPlaying) {
      audioRef.current.pause();
      setMusicPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setMusicPlaying(true))
        .catch(() => setMusicPlaying(false));
    }
  };

  if (isAdminRoute) {
    return <AdminPanel />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <EnvelopeGate isOpen={opened} onOpen={handleOpen} />

      <div className="relative min-h-[100dvh] w-full bg-[#2B0710] sm:py-6">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 hidden sm:block"
          style={{
            background:
              'radial-gradient(circle at 20% 15%, rgba(196, 154, 69, 0.14) 0%, transparent 45%), radial-gradient(circle at 80% 85%, rgba(169, 92, 110, 0.14) 0%, transparent 45%)',
          }}
        />

        {opened && <AmbientPetals />}

        {opened && (
          <FloatingControls
            musicPlaying={musicPlaying}
            musicAvailable={musicAvailable}
            onToggleMusic={toggleMusic}
          />
        )}

        <main className="paper-ivory deckled-frame relative mx-auto w-full max-w-[460px] overflow-x-clip sm:rounded-[28px]">
          <GanpatiHero />
          <CoupleReveal />
          <SaveTheDate />
          <CoupleGallery />
          <EventsTimeline />
          <VenuesSection />
          <ClosingWreath />
        </main>
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ImagesProvider>
      <InvitationApp />
    </ImagesProvider>
  );
}
