import { useRef, useState } from 'react';
import { useScroll } from 'framer-motion';
import { useFullscreenShortcut } from './hooks/useFullscreenShortcut';
import { useGSAP } from './animations/gsapSetup';
import { initHeroToAboutTransition, watchHeroLayout } from './animations/heroToAboutTransition';
import { BackgroundSnow } from './components/BackgroundSnow';
import { DynamicNavbar } from './components/DynamicNavbar';
import { OpeningGateAndHero } from './components/OpeningGateAndHero';
import { PostHeroSections } from './components/PostHeroSections';
import { Footer } from './components/Footer';
import { ambientAudio } from './utils/ambientAudio';
import TargetCursor from './components/ui/TargetCursor';

export default function App() {
  const gateRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  // Fullscreen the document root to preserve native window scrolling.
  const portfolioRootRef = useRef<HTMLElement | null>(typeof document === 'undefined' ? null : document.documentElement);
  const { isFullscreen, toggleFullscreen } = useFullscreenShortcut(portfolioRootRef);
  const [audioPlaying, setAudioPlaying] = useState(false);

  // Scroll tracker strictly on the sticky gate wrapper (overflow-x: clip preserved)
  const { scrollYProgress: gateProgress } = useScroll({
    target: gateRef,
    offset: ['start start', 'end end'],
  });

  useGSAP(() => {
    const main = mainRef.current;
    if (!main) return;
    const disposeTransition = initHeroToAboutTransition(main);
    const stopWatching = watchHeroLayout(main);
    return () => {
      stopWatching();
      disposeTransition();
    };
  }, { scope: mainRef });

  const handleToggleAudio = () => {
    const isNowPlaying = ambientAudio.toggle();
    setAudioPlaying(isNowPlaying);
  };

  return (
    <div
      className="relative min-h-screen bg-[#050507] text-[#f3efe7] selection:bg-[#ff6b35]/30 selection:text-[#f3efe7]"
      style={{ overflowX: 'clip' }}
    >
      <TargetCursor
        targetSelector="a[href], button, [role='button'], [role='switch']"
        cursorColor="#ffffff"
        cursorColorOnTarget="#ff6b35"
        size={36}
        cornerSize={12}
        thickness={2}
        padding={6}
        container={null}
      />
      {/* 1. RewampUI Pixel Snow Background (customized dark-black palette) */}
      <BackgroundSnow />

      {/* 2. Dynamic Scroll-Scrubbed Navbar */}
      <DynamicNavbar
        gateProgress={gateProgress}
        audioPlaying={audioPlaying}
        onToggleAudio={handleToggleAudio}
      />

      {/* 3. Main Content Stream */}
      <main ref={mainRef} style={{ overflowX: 'clip' }}>
        {/* Entry Gate + Slow Scroll Hero */}
        <OpeningGateAndHero
          gateRef={gateRef}
          gateProgress={gateProgress}
          audioPlaying={audioPlaying}
          onToggleAudio={handleToggleAudio}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />

        {/* Modular Sections */}
        <PostHeroSections />
      </main>

      {/* 4. Footer */}
      <Footer />
    </div>
  );
}
