import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface DynamicNavbarProps {
  gateProgress: MotionValue<number>;
  audioPlaying: boolean;
  onToggleAudio: () => void;
}

const NAV_LINKS = [
  { id: 'about',      label: 'About'      },
  { id: 'work',       label: 'Work'       },
  { id: 'toolkit',    label: 'Toolkit'    },
  { id: 'experience', label: 'Experience' },
];

// ─── Glassmorphism surface tokens ────────────────────────────────────────────
//
// Replicates the 21st.dev Glassmorphism Navigation aesthetic:
//   • Dark-tinted frosted backdrop (blur-xl + saturate-150)
//   • Single-pixel specular top border (white/14)
//   • Soft three-layer drop shadow for depth
//   • Active link: filled ghost-white pill with spring layout animation
//   • Mobile: AnimatePresence sheet slides down from the bar
//
const GLASS_SHADOW =
  '0 0 0 1px rgba(255,255,255,0.06), 0 4px 24px -4px rgba(0,0,0,0.72), 0 1px 2px rgba(0,0,0,0.5)';
const GLASS_WEBKIT = 'blur(20px) saturate(160%)';

export function DynamicNavbar({
  gateProgress,
  audioPlaying,
  onToggleAudio,
}: DynamicNavbarProps) {
  const prefersReduced = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileOpen, setMobileOpen]       = useState(false);
  const mobileRef = useRef<HTMLDivElement>(null);

  // ── Framer Motion scrubbed reveal (unchanged) ─────────────────────────────
  const rawOpacity = useTransform(gateProgress, [0.05, 0.25], [0, 1]);
  const rawY       = useTransform(gateProgress, [0.05, 0.25], [-20, 0]);

  // isPillMode kept for backward compat — no longer used for styling but
  // preserves the existing event listener path without touching the scrub logic.
  useMotionValueEvent(gateProgress, 'change', () => { /* pill mode removed */ });

  // ── Active-section tracker (unchanged) ───────────────────────────────────
  useEffect(() => {
    const ids = ['hero', ...NAV_LINKS.map((l) => l.id), 'contact'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on outside click
  useEffect(() => {
    if (!mobileOpen) return;
    const handler = (e: MouseEvent) => {
      if (mobileRef.current && !mobileRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [mobileOpen]);

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <motion.header
      style={
        prefersReduced
          ? {
              opacity: 1, y: 0,
              WebkitBackdropFilter: GLASS_WEBKIT,
            }
          : {
              opacity: rawOpacity, y: rawY,
              WebkitBackdropFilter: GLASS_WEBKIT,
            }
      }
      className="fixed top-3 inset-x-0 z-50 isolate flex justify-center px-4 sm:px-6 pointer-events-none"
    >
      {/*
       * Glass pill container — always visible, single consistent treatment.
       * bg   : very dark tint so content behind bleeds through without
       *        washing out the navbar text.
       * border: top specular highlight (white/14) + full ring (white/8).
       * shadow: three-layer depth stack.
       * backdrop: blur-xl saturate-150 for the frosted glass look.
       */}
      <div
        ref={mobileRef}
        className="
          w-full max-w-4xl
          pointer-events-auto
          rounded-2xl
          bg-[#0a0c10]/60
          backdrop-blur-xl backdrop-saturate-150
          border border-white/[0.08]
          px-3 py-2
        "
        style={{
          boxShadow: GLASS_SHADOW,
          // Specular top highlight lives in a pseudo-element equivalent via
          // an extra inset shadow layered on top of the outer shadow stack.
          backgroundImage:
            'linear-gradient(180deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0) 60%)',
        }}
      >
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between gap-2"
        >
          {/* ── Brand ─────────────────────────────────────────────────── */}
          <a
            href="#hero"
            className="flex items-center gap-2 shrink-0 text-sm font-display tracking-tight text-[#f3efe7] hover:text-white transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#ff6b35]/15 border border-[#ff6b35]/30 text-[11px] font-mono-tech text-[#ff6b35]">
              UR
            </span>
            <span className="hidden sm:inline font-semibold">{PROFILE.name}</span>
          </a>

          {/* ── Desktop nav links ──────────────────────────────────────── */}
          <ul className="hidden md:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`
                      relative inline-flex items-center px-3 py-1.5
                      text-xs font-mono-tech tracking-wide rounded-xl
                      transition-colors duration-200
                      ${isActive
                        ? 'text-[#f3efe7]'
                        : 'text-[#9ca3af] hover:text-[#e4e4e7]'}
                    `}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-bg"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-white/[0.09] border border-white/[0.12] -z-10"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* ── Right actions ─────────────────────────────────────────── */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Audio toggle */}
            <button
              type="button"
              onClick={onToggleAudio}
              aria-label={audioPlaying ? 'Mute ambient music' : 'Turn on ambient music'}
              title={audioPlaying ? 'Mute music' : 'Play ambient music'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.05] border border-white/[0.08] text-[#f3efe7]/70 hover:text-[#f3efe7] hover:bg-white/[0.09] transition-colors cursor-pointer"
            >
              {audioPlaying
                ? <Volume2 className="h-3.5 w-3.5 text-[#7dd3fc]" />
                : <VolumeX  className="h-3.5 w-3.5" />}
            </button>

            {/* Résumé */}
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 rounded-xl bg-white/[0.05] border border-white/[0.08] px-3 py-1.5 text-xs font-mono-tech text-[#f3efe7]/80 hover:text-white hover:bg-white/[0.09] transition-colors"
            >
              Résumé
              <ArrowUpRight className="h-3 w-3 text-[#9ca3af]" />
            </a>

            {/* Contact CTA */}
            <a
              href="#contact"
              className={`
                hidden sm:inline-flex items-center rounded-xl px-3.5 py-1.5
                text-xs font-mono-tech font-medium transition-all duration-200
                ${activeSection === 'contact'
                  ? 'bg-[#ff6b35] text-[#050507]'
                  : 'bg-[#ff6b35]/12 text-[#ff6b35] border border-[#ff6b35]/35 hover:bg-[#ff6b35] hover:text-[#050507]'}
              `}
            >
              Contact
            </a>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-8 w-8 items-center justify-center rounded-xl bg-white/[0.05] border border-white/[0.08] text-[#f3efe7] hover:bg-white/[0.09] transition-colors"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* ── Mobile sheet ────────────────────────────────────────────── */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
              className="md:hidden overflow-hidden"
            >
              <div className="mt-2 pt-2.5 border-t border-white/[0.08] flex flex-col gap-1 pb-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`
                      px-3 py-2 rounded-xl text-sm font-mono-tech transition-colors
                      ${activeSection === link.id
                        ? 'bg-white/[0.09] text-[#f3efe7]'
                        : 'text-[#9ca3af] hover:text-[#f3efe7] hover:bg-white/[0.05]'}
                    `}
                  >
                    {link.label}
                  </a>
                ))}

                <div className="flex items-center gap-2 pt-2">
                  <a
                    href={PROFILE.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.05] border border-white/[0.08] py-2 text-xs font-mono-tech text-[#f3efe7]"
                  >
                    Résumé <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 inline-flex items-center justify-center rounded-xl bg-[#ff6b35] py-2 text-xs font-mono-tech font-medium text-[#050507]"
                  >
                    Contact
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
