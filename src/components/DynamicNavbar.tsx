import { useEffect, useState } from 'react';
import {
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
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'experience', label: 'Experience' },
];

export function DynamicNavbar({
  gateProgress,
  audioPlaying,
  onToggleAudio,
}: DynamicNavbarProps) {
  const prefersReduced = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isPillMode, setIsPillMode] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Scrubbed reveal: 0.05 -> 0.25
  const rawOpacity = useTransform(gateProgress, [0.05, 0.25], [0, 1]);
  const rawY = useTransform(gateProgress, [0.05, 0.25], [-16, 0]);

  useMotionValueEvent(gateProgress, 'change', (latest) => {
    setIsPillMode(latest >= 0.22);
  });

  useEffect(() => {
    const ids = ['hero', ...NAV_LINKS.map((l) => l.id), 'contact'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showPill = prefersReduced || isPillMode;

  return (
    <motion.header
      style={prefersReduced ? { opacity: 1, y: 0 } : { opacity: rawOpacity, y: rawY }}
      className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none rounded-b-2xl bg-[#07090d]/85 backdrop-blur-md"
    >
      <div
        className={`mx-auto transition-all duration-500 pointer-events-auto ${
          showPill
            ? 'max-w-4xl rounded-full metallic-glass px-4 py-2.5'
            : 'max-w-5xl rounded-2xl bg-transparent border border-transparent px-4 py-3'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between gap-3"
        >
          {/* Brand */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-[#f3efe7] hover:text-white transition-colors"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md metallic-pill text-[11px] font-mono-tech text-[#ff6b35]">
              UR
            </span>
            <span className="hidden sm:inline">{PROFILE.name}</span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`relative px-3 py-1.5 text-xs tracking-wide transition-colors rounded-full ${
                      isActive
                        ? 'text-[#f3efe7]'
                        : 'text-[#9ca3af] hover:text-[#f3efe7]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/10 -z-10"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleAudio}
              aria-label={audioPlaying ? 'Mute ambient music' : 'Turn on ambient music'}
              title={audioPlaying ? 'Mute music' : 'Play ambient music'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full metallic-pill text-[#f3efe7]/80 hover:text-[#f3efe7] hover:border-white/25 transition-colors cursor-pointer"
            >
              {audioPlaying ? (
                <Volume2 className="h-3.5 w-3.5 text-[#7dd3fc]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>

            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 rounded-full metallic-pill px-3 py-1.5 text-xs text-[#f3efe7]/90 hover:text-white hover:border-white/25 transition-colors"
            >
              <span>Résumé</span>
              <ArrowUpRight className="h-3 w-3 text-[#9ca3af]" />
            </a>

            <a
              href="#contact"
              className={`hidden sm:inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                activeSection === 'contact'
                  ? 'bg-[#ff6b35] text-[#050507]'
                  : 'bg-[#ff6b35]/15 text-[#ff6b35] border border-[#ff6b35]/40 hover:bg-[#ff6b35] hover:text-[#050507]'
              }`}
            >
              Contact
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-8 w-8 items-center justify-center rounded-full metallic-pill text-[#f3efe7]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-1.5 pb-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2 rounded-xl text-sm transition-colors ${
                  activeSection === link.id
                    ? 'bg-white/10 text-[#f3efe7]'
                    : 'text-[#9ca3af] hover:text-[#f3efe7]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-2 pt-2">
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl metallic-pill py-2 text-xs text-[#f3efe7]"
              >
                Résumé <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex-1 inline-flex items-center justify-center rounded-xl bg-[#ff6b35] py-2 text-xs font-medium text-[#050507]"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </motion.header>
  );
}
