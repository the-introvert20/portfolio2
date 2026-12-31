import { useRef } from 'react';
import { useGSAP } from '../animations/gsapSetup';
import { initToolkitScroll } from '../animations/toolkitScroll';
import { TOOLKIT_ROWS } from '../data/portfolio';
import { ToolkitIcon } from './ui/ToolkitIcons';

export function ToolkitMarquee() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      return initToolkitScroll(el);
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section
      id="toolkit"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32"
      style={{ overflowX: 'clip' }}
    >
      {/* Section heading */}
      <div className="mx-auto max-w-5xl px-6 sm:px-10 mb-16">
        <div data-section-heading>
          <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#ff6b35]">
            03 · Technical Toolkit
          </p>
          <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl tracking-tight text-[#f3efe7]">
            Technologies I work with.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#9ca3af] max-w-sm leading-relaxed">
            A practical overview of the languages, frameworks, models and tools
            behind my projects and internships.
          </p>
        </div>
      </div>

      {/* Rows */}
      <div className="mx-auto max-w-5xl px-6 sm:px-10 space-y-0">
        {TOOLKIT_ROWS.map((row) => (
          <div
            key={row.index}
            data-tk-row
            className="group"
          >
            {/* Top rule — scrub target */}
            <hr
              data-tk-line
              className="border-0 h-px bg-white/10 w-full origin-left"
            />

            <div className="py-5 sm:py-6 grid grid-cols-[minmax(0,10rem)_1fr] sm:grid-cols-[minmax(0,13rem)_1fr] items-start gap-x-8">
              {/* Left: numbered label */}
              <div className="flex items-baseline gap-2.5 pt-0.5">
                <span className="font-mono-tech text-[11px] text-[#ff6b35] tabular-nums select-none">
                  {row.index}
                </span>
                <span className="font-mono-tech text-sm sm:text-base text-[#f3efe7]">
                  {row.label}
                </span>
              </div>

              {/* Right: pill badges */}
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {row.pills.map((pill) => (
                  <span
                    key={pill}
                    data-tk-pill
                    className={[
                      // base layout
                      'tk-pill',
                      'inline-flex items-center gap-2 rounded-full',
                      'px-3.5 py-1.5',
                      'text-xs sm:text-sm font-mono-tech text-[#e4e4e7] whitespace-nowrap',
                      // surface
                      'metallic-glass',
                      // border — base + hover
                      'border border-white/[0.09]',
                      'hover:border-white/25 focus-visible:border-white/25',
                      // lift on hover
                      'hover:-translate-y-px focus-visible:-translate-y-px',
                      // transition
                      'transition-[border-color,transform,box-shadow] duration-200 ease-out',
                      // glow on hover
                      'hover:shadow-[0_0_0_1px_rgba(125,211,252,0.12),0_4px_12px_-4px_rgba(0,0,0,0.6)]',
                    ].join(' ')}
                  >
                    {/* Icon — 14×14, aria-hidden inside each SVG */}
                    <span className="shrink-0 flex items-center justify-center w-[14px] h-[14px]">
                      <ToolkitIcon label={pill} size={14} />
                    </span>
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Bottom rule closing the last row */}
        <hr className="border-0 h-px bg-white/10 w-full" />
      </div>
    </section>
  );
}
