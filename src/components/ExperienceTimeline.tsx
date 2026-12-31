import { EXPERIENCES } from '../data/portfolio';
import { DissolveSection } from './DissolveSection';

export function ExperienceTimeline() {
  return (
    <section id="experience" className="relative z-10 py-24 sm:py-32 px-6 sm:px-10">
      <DissolveSection variant="tall" transition="cross-dissolve">
      <div className="mx-auto max-w-5xl">
        <div
          data-section-heading
          className="mb-14"
        >
          <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#ff6b35]">
            04 · Experience
          </p>
          <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl tracking-tight text-[#f3efe7]">
            Internships &amp; applied engineering.
          </h2>
        </div>

        <div data-experience-track className="relative pl-7 sm:pl-10">
          {/* Background Track */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-white/10"
          />

          {/* Scroll-Linked Progress Line */}
          <div
            aria-hidden="true"
            data-experience-line
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-[#ff6b35] via-[#7dd3fc] to-[#ff6b35]"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                className="relative rounded-3xl metallic-glass metallic-glass-hover p-6 sm:p-8"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[33px] top-8 h-3 w-3 rounded-full border border-[#ff6b35] bg-[#050507] shadow-[0_0_12px_rgba(255,107,53,0.6)]"
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#7dd3fc]">
                    {exp.organization}
                  </span>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#9ca3af]">
                    {exp.focus}
                  </span>
                </div>

                <h3 className="font-serif-display text-2xl sm:text-3xl text-[#f3efe7]">
                  {exp.role}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#a1a1aa]">
                  {exp.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full metallic-pill px-3 py-1 text-[11px] font-mono-tech text-[#d4d4d8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      </DissolveSection>
    </section>
  );
}
