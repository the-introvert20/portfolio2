import { Award, GraduationCap, MapPin } from 'lucide-react';
import { CREDENTIALS, PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    /*
     * overflow-x: clip keeps the GSAP x-slide tweens (±72 px) from
     * creating a horizontal scrollbar without establishing a new
     * containing block for position:fixed (which overflow:hidden would).
     * py-14 / sm:py-16 gives enough top breathing room below the navbar
     * while keeping the whole 3-card layout inside one desktop viewport.
     */
    <section
      id="about"
      className="relative z-10 py-14 sm:py-16 px-6 sm:px-10"
      style={{ overflowX: 'clip' }}
    >
      <div data-about-track data-dissolve-content>
        <div className="mx-auto w-full max-w-5xl">

          {/* ── Header ─────────────────────────────────────────────── */}
          {/* mb-7 instead of mb-12 recovers ~20 px vertically */}
          <div data-about-header className="mb-7">
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#ff6b35]">
              01 · About
            </p>
            <h2 className="mt-2 font-serif-display text-4xl sm:text-5xl tracking-tight text-[#f3efe7]">
              Built on clarity, retrieval, and real-world utility.
            </h2>
          </div>

          {/* ── 3-card grid ────────────────────────────────────────── */}
          {/*
           * gap-5 (20 px) instead of gap-8 (32 px).
           * items-start so the two right cards align to the bio top,
           * not stretch to match its height (which could overflow).
           */}
          <div
            data-about-body
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
          >

            {/* Left — Narrative Bio ─────────────────────────────────── */}
            {/*
             * p-5 sm:p-6 instead of p-7 sm:p-9 saves ~24–36 px.
             * space-y-3 instead of space-y-5 saves another ~16 px.
             * leading-[1.6] keeps body copy readable without the extra
             * line height overhead from the global 1.7 default.
             */}
            <div
              data-about-bio
              className="lg:col-span-7 rounded-3xl metallic-glass p-5 sm:p-6 space-y-3"
            >
              <p className="text-sm sm:text-base leading-[1.6] text-[#e4e4e7]">
                I&apos;m{' '}
                <span className="text-[#f3efe7] font-medium">{PROFILE.name}</span>,
                an AI Engineer and Software Developer pursuing my{' '}
                <span className="text-[#f3efe7]">{PROFILE.education.degree}</span> at{' '}
                <span className="text-[#f3efe7]">{PROFILE.education.college}</span>.
              </p>
              <p className="text-sm leading-[1.6] text-[#a1a1aa]">
                Across internships with{' '}
                <span className="text-[#e4e4e7]">1M1B</span>,{' '}
                <span className="text-[#e4e4e7]">Pegasystems</span>, and{' '}
                <span className="text-[#e4e4e7]">Edunet Foundation / IBM SkillsBuild</span>,
                I&apos;ve worked at the intersection of sustainability AI, low-code
                enterprise automation, and cloud-hosted foundation models.
              </p>
              <p className="text-sm leading-[1.6] text-[#a1a1aa]">
                My personal projects—
                <span className="text-[#ff6b35]">offset.io</span>,{' '}
                <span className="text-[#7dd3fc]">LectureMind.AI</span>, and{' '}
                <span className="text-[#ff6b35]">HydroSathi</span>—focus on
                systems where users can inspect the underlying math, trace
                retrieved sources, and interact naturally across languages.
              </p>

              {/* Location + cohort pills */}
              {/* pt-2 instead of pt-3, border always visible (no overflow:hidden) */}
              <div className="pt-2 flex flex-wrap items-center gap-2.5 border-t border-white/10 text-xs font-mono-tech text-[#9ca3af]">
                <span className="inline-flex items-center gap-1.5 rounded-full metallic-pill px-3 py-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#ff6b35]" />
                  {PROFILE.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full metallic-pill px-3 py-1.5">
                  Class of {PROFILE.education.graduation}
                </span>
              </div>
            </div>

            {/* Right column — Education + Credentials ─────────────── */}
            {/* space-y-4 instead of space-y-5 */}
            <div className="lg:col-span-5 space-y-4">

              {/* Education card */}
              {/* p-4 sm:p-5 trims ~8–16 px; mb-3 instead of mb-4 on the label row */}
              <div data-about-education className="rounded-3xl metallic-glass p-4 sm:p-5">
                <div className="flex items-center gap-2.5 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#7dd3fc] mb-3">
                  <GraduationCap className="h-4 w-4" />
                  <span>Education</span>
                </div>
                <h3 className="text-sm font-medium text-[#f3efe7] leading-snug">
                  {PROFILE.education.degree}
                </h3>
                <p className="mt-1 text-xs text-[#a1a1aa] leading-[1.55]">
                  {PROFILE.education.college}
                </p>
                <p className="mt-2 font-mono-tech text-xs text-[#ff6b35]">
                  Expected Graduation · {PROFILE.education.graduation}
                </p>
              </div>

              {/* Credentials card */}
              <div data-about-certs className="rounded-3xl metallic-glass p-4 sm:p-5">
                <div className="flex items-center gap-2.5 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#ff6b35] mb-3">
                  <Award className="h-4 w-4" />
                  <span>Programs &amp; Credentials</span>
                </div>
                {/* space-y-2 instead of space-y-2.5 */}
                <ul className="space-y-2">
                  {CREDENTIALS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[#d4d4d8] leading-[1.55]"
                    >
                      <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#7dd3fc]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
