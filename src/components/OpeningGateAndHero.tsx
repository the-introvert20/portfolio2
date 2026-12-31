import { lazy, Suspense, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Maximize2, Minimize2, Music, SkipForward } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const DitherVeil = lazy(() => import('./ui/DitherVeil'));

interface OpeningGateAndHeroProps {
  gateRef: React.RefObject<HTMLDivElement | null>;
  gateProgress: MotionValue<number>;
  audioPlaying: boolean;
  onToggleAudio: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function OpeningGateAndHero({
  gateRef,
  gateProgress,
  audioPlaying,
  onToggleAudio,
  isFullscreen,
  onToggleFullscreen,
}: OpeningGateAndHeroProps) {
  const prefersReduced = useReducedMotion();
  const [heroInteractive, setHeroInteractive] = useState(Boolean(prefersReduced));
  const [gateDismissed, setGateDismissed] = useState(Boolean(prefersReduced));

  // Damped spring for slow, non-snapping Hero scrub (0.15 -> 0.85, hold 0.85 -> 1.0)
  const smoothProgress = useSpring(gateProgress, {
    stiffness: 65,
    damping: 24,
    mass: 0.9,
  });

  useMotionValueEvent(gateProgress, 'change', (v) => {
    setGateDismissed(v > 0.14);
    setHeroInteractive(v >= 0.52);
  });

  // Entry gate fades out early: 0.02 -> 0.15
  const gateOpacity = useTransform(gateProgress, [0.02, 0.15], [1, 0]);
  const gateScale = useTransform(gateProgress, [0.02, 0.15], [1, 0.97]);

  // Sequential damped Hero reveals across 0.15 -> 0.85
  const kickerOpacity = useTransform(smoothProgress, [0.15, 0.3], [0, 1]);
  const kickerY = useTransform(smoothProgress, [0.15, 0.3], [18, 0]);
  const headlineOpacity = useTransform(smoothProgress, [0.24, 0.48], [0, 1]);
  const headlineY = useTransform(smoothProgress, [0.24, 0.48], [32, 0]);
  const bioOpacity = useTransform(smoothProgress, [0.38, 0.62], [0, 1]);
  const bioY = useTransform(smoothProgress, [0.38, 0.62], [24, 0]);
  const portraitOpacity = useTransform(smoothProgress, [0.46, 0.74], [0, 1]);
  const portraitY = useTransform(smoothProgress, [0.46, 0.74], [28, 0]);
  const portraitScale = useTransform(smoothProgress, [0.46, 0.74], [0.95, 1]);
  const ctaOpacity = useTransform(smoothProgress, [0.6, 0.85], [0, 1]);
  const ctaY = useTransform(smoothProgress, [0.6, 0.85], [18, 0]);

  const scrollCueRef = useRef<HTMLDivElement>(null);
  const handleSkipIntro = () => {
    const el = gateRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const targetScroll = top + (el.offsetHeight - window.innerHeight) * 0.88;
    window.scrollTo({ top: targetScroll, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  if (prefersReduced) {
    return (
      <section id="hero" className="relative z-10 min-h-screen flex items-center pt-28 pb-20 px-6 sm:px-10">
        <HeroContent kickerStyle={{}} headlineStyle={{}} bioStyle={{}} portraitStyle={{}} ctaStyle={{}} interactive />
      </section>
    );
  }

  return (
    <div data-hero-handoff className="relative">
    <div id="hero" ref={gateRef} className="relative z-10 h-[260vh]" style={{ overflowX: 'clip' }}>
      <div data-hero-stage className="sticky top-0 h-screen w-full flex items-center justify-center px-6 sm:px-10">
        <motion.div
          ref={scrollCueRef}
          style={{ opacity: gateOpacity, scale: gateScale }}
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center px-6 ${gateDismissed ? 'pointer-events-none' : 'pointer-events-auto'}`}
          aria-hidden={gateDismissed}
        >
          <div className="flex flex-col items-center gap-6 text-center">
            <button type="button" onClick={onToggleAudio}
              className="group inline-flex items-center gap-2.5 rounded-full metallic-glass metallic-glass-hover px-5 py-2.5 text-xs font-mono-tech uppercase tracking-[0.18em] text-[#f3efe7] cursor-pointer">
              <Music className={`h-3.5 w-3.5 transition-colors ${audioPlaying ? 'text-[#7dd3fc]' : 'text-[#ff6b35]'}`} />
              <span>{audioPlaying ? 'Music on — Mute' : 'Turn on music'}</span>
            </button>
            <button type="button" onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen (F)' : 'Enter fullscreen (F)'}
              className="group inline-flex items-center gap-2.5 rounded-full metallic-glass metallic-glass-hover px-5 py-2.5 text-xs font-mono-tech uppercase tracking-[0.18em] text-[#f3efe7] cursor-pointer">
              {isFullscreen
                ? <Minimize2 className="h-3.5 w-3.5 text-[#7dd3fc]" />
                : <Maximize2 className="h-3.5 w-3.5 text-[#9ca3af]" />}
              <span>{isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}</span>
              <kbd className="rounded border border-white/20 px-1.5 py-0.5 text-[10px] text-[#f3efe7]/60 normal-case">F</kbd>
            </button>
            <div className="flex flex-col items-center gap-2 text-[#9ca3af]">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em]">Scroll down</span>
              <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>
                <ArrowDown className="h-3.5 w-3.5 text-[#f3efe7]/60" />
              </motion.div>
            </div>
            <button type="button" onClick={handleSkipIntro}
              className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#9ca3af]/80 hover:text-[#f3efe7] transition-colors cursor-pointer">
              <span>Skip intro</span><SkipForward className="h-3 w-3" />
            </button>
          </div>
        </motion.div>
        <div className={`w-full ${heroInteractive ? 'pointer-events-auto' : 'pointer-events-none'}`}>
          <HeroContent
            kickerStyle={{ opacity: kickerOpacity, y: kickerY }}
            headlineStyle={{ opacity: headlineOpacity, y: headlineY }}
            bioStyle={{ opacity: bioOpacity, y: bioY }}
            portraitStyle={{ opacity: portraitOpacity, y: portraitY, scale: portraitScale }}
            ctaStyle={{ opacity: ctaOpacity, y: ctaY }}
            interactive={heroInteractive}
          />
        </div>
      </div>
    </div>
    </div>
  );
}
interface HeroContentProps {
  kickerStyle: Record<string, unknown>;
  headlineStyle: Record<string, unknown>;
  bioStyle: Record<string, unknown>;
  portraitStyle: Record<string, unknown>;
  ctaStyle: Record<string, unknown>;
  interactive: boolean;
}

function HeroContent({
  kickerStyle,
  headlineStyle,
  bioStyle,
  portraitStyle,
  ctaStyle,
  interactive,
}: HeroContentProps) {
  const [ditherEnabled, setDitherEnabled] = useState(() => {
    try {
      return localStorage.getItem('portrait-dither') !== 'off';
    } catch {
      return true;
    }
  });

  const toggleDither = () => {
    const next = !ditherEnabled;
    setDitherEnabled(next);
    try {
      localStorage.setItem('portrait-dither', next ? 'on' : 'off');
    } catch {
      // The toggle still works when storage is unavailable.
    }
  };

  return (
    <div className="mx-auto max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-14 sm:pt-16">
      {/* Left Column: Editorial Headline + Bio + CTAs */}
      <div data-hero-copy className="lg:col-span-7 flex flex-col items-start">
        <motion.div
          style={kickerStyle}
          className="inline-flex items-center gap-2.5 rounded-full metallic-pill px-3.5 py-1.5 mb-6"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b35]" />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#f3efe7]/85">
            {PROFILE.role} · {PROFILE.location}
          </span>
        </motion.div>

        <motion.h1
          style={headlineStyle}
          className="font-serif-display text-5xl sm:text-6xl lg:text-[4.6rem] leading-[0.98] tracking-[-0.02em] text-[#f3efe7]"
        >
          Don&apos;t Assume<br />
          it Works,<br />
          <span className="text-[#ff6b35]">Prove it</span>
        </motion.h1>

        <motion.p
          style={bioStyle}
          className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#a1a1aa]"
        >
          I&apos;m <span className="text-[#f3efe7] font-medium">{PROFILE.name}</span>,
          a B.Tech Computer Science student at THDC-IHET (2027) crafting auditable
          carbon tools, RAG-powered study assistants, and multilingual data
          applications.
        </motion.p>

        <motion.div
          style={ctaStyle}
          className={`mt-8 flex flex-wrap items-center gap-3 ${
            interactive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-[#ff6b35] px-5 py-2.5 text-sm font-medium text-[#050507] hover:bg-[#ff7f50] transition-colors"
          >
            <span>Explore Work</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full metallic-glass metallic-glass-hover px-4 py-2.5 text-sm text-[#f3efe7]"
          >
            <span>Résumé</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#7dd3fc]" />
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full metallic-pill px-4 py-2.5 text-sm text-[#d4d4d8] hover:text-white transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#9ca3af]" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full metallic-pill px-4 py-2.5 text-sm text-[#d4d4d8] hover:text-white transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#9ca3af]" />
          </a>
        </motion.div>
      </div>

      {/* Right column portrait */}
      <motion.div
        style={portraitStyle}
        className="lg:col-span-5 flex flex-col items-center lg:items-end"
      >
        <div data-hero-portrait className="relative w-full max-w-[320px] sm:max-w-[350px] rounded-3xl metallic-glass p-3">
          {/* Top Metallic Chrome Bar */}
          <div className="flex items-center justify-between px-2 pb-2.5">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#9ca3af]">
              PORTRAIT · WEBP
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#7dd3fc]">
              THDC-IHET &apos;27
            </span>
          </div>

          <div
            data-slot="hero-portrait-dither"
            className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-[#09090d] border border-white/10"
          >
            {ditherEnabled ? (
              <Suspense fallback={<img src={PROFILE.portrait} alt={`${PROFILE.name} portrait`} className="h-full w-full object-cover" />}>
                <DitherVeil
                  src={PROFILE.portrait}
                  alt={`${PROFILE.name} portrait`}
                  fit="cover"
                  pattern="floyd"
                  pixelSize={2}
                  revealRadius={110}
                  rim={0.04}
                />
              </Suspense>
            ) : (
              <img src={PROFILE.portrait} alt={`${PROFILE.name} portrait`} className="h-full w-full object-cover" />
            )}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(5,5,7,0) 62%, rgba(5,5,7,0.72) 100%)',
              }}
            />
          </div>

          {/* Bottom Specular Strip */}
          <div className="flex items-center justify-between px-2 pt-2.5">
            <span className="font-mono-tech text-[11px] text-[#d4d4d8]">
              {PROFILE.name}
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#ff6b35]">
              AI / SWE
            </span>
          </div>
        </div>
        <button
          data-hero-observation
          type="button"
          role="switch"
          aria-checked={ditherEnabled}
          onClick={toggleDither}
          data-cursor-label="Toggle dither"
          className="mt-3 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#d4d4d8] focus-visible:outline-2 focus-visible:outline-[#7dd3fc]"
        >
          <span>Dither Effect</span>
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full transition-colors ${ditherEnabled ? 'bg-[#ff5a26] shadow-[0_0_6px_2px_rgba(255,90,38,0.55)]' : 'bg-[#555560]'}`}
          />
          <span>{ditherEnabled ? 'On' : 'Off'}</span>
        </button>
      </motion.div>
    </div>
  );
}


