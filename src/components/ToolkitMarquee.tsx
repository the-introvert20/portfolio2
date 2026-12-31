import { useReducedMotion } from 'framer-motion';
import { SKILL_MARQUEE_ROWS } from '../data/portfolio';
import { DissolveSection } from './DissolveSection';

export function ToolkitMarquee() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="toolkit"
      className="relative z-10 py-24 sm:py-32"
      style={{ overflowX: 'clip' }}
    >
      <DissolveSection variant="tall" transition="wipe">
      <div className="mx-auto max-w-5xl px-6 sm:px-10 mb-12">
        <div
          data-section-heading
        >
          <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#ff6b35]">
            03 · Technical Toolkit
          </p>
          <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl tracking-tight text-[#f3efe7]">
            Languages, retrieval &amp; engineering stack.
          </h2>
        </div>
      </div>

      {/* Opposing-direction Marquee Rows */}
      <div className="space-y-6">
        {SKILL_MARQUEE_ROWS.map((group) => {
          const doubled = [...group.items, ...group.items];
          return (
            <div key={group.category} data-st-reveal className="marquee-group space-y-2.5">
              <div className="mx-auto max-w-5xl px-6 sm:px-10">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#9ca3af]">
                  {group.category}
                </span>
              </div>

              {prefersReduced ? (
                <div className="mx-auto max-w-5xl px-6 sm:px-10 flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <SkillBadge key={skill} label={skill} />
                  ))}
                </div>
              ) : (
                <div className="relative flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                  <div
                    className={`flex w-max gap-3 py-1 ${
                      group.direction === 'left'
                        ? 'animate-marquee-left'
                        : 'animate-marquee-right'
                    }`}
                  >
                    {doubled.map((skill, idx) => (
                      <SkillBadge key={`${group.category}-${skill}-${idx}`} label={skill} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      </DissolveSection>
    </section>
  );
}

function SkillBadge({ label }: { label: string }) {
  return (
    <div data-st-card className="inline-flex items-center gap-2.5 rounded-full metallic-glass px-4 py-2 text-xs sm:text-sm text-[#e4e4e7] whitespace-nowrap hover:border-white/25 transition-colors">
      <span className="h-1.5 w-1.5 rounded-full bg-[#7dd3fc]/80" />
      <span className="font-mono-tech tracking-tight">{label}</span>
    </div>
  );
}
