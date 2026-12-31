import { Award, GraduationCap, MapPin } from 'lucide-react';
import { CREDENTIALS, PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-24 sm:py-32 px-6 sm:px-10" style={{ overflowX: 'clip' }}>
      <div data-about-track data-dissolve-content>
      <div className="mx-auto w-full max-w-5xl">
        <div data-about-header className="mb-12">
          <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#ff6b35]">
            01 · About
          </p>
          <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl tracking-tight text-[#f3efe7]">
            Built on clarity, retrieval, and real-world utility.
          </h2>
        </div>

        <div data-about-body className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Narrative Bio */}
          <div
            data-about-bio
            data-about-box
            className="lg:col-span-7 rounded-3xl metallic-glass p-7 sm:p-9 space-y-5"
          >
            <p className="text-base sm:text-lg leading-relaxed text-[#e4e4e7]">
              I&apos;m <span className="text-[#f3efe7] font-medium">{PROFILE.name}</span>,
              an AI Engineer and Software Developer pursuing my{' '}
              <span className="text-[#f3efe7]">{PROFILE.education.degree}</span> at{' '}
              <span className="text-[#f3efe7]">{PROFILE.education.college}</span>.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#a1a1aa]">
              Across internships with <span className="text-[#e4e4e7]">1M1B</span>,{' '}
              <span className="text-[#e4e4e7]">Pegasystems</span>, and{' '}
              <span className="text-[#e4e4e7]">Edunet Foundation / IBM SkillsBuild</span>,
              I&apos;ve worked at the intersection of sustainability AI, low-code
              enterprise automation, and cloud-hosted foundation models.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#a1a1aa]">
              My personal projects—<span className="text-[#ff6b35]">offset.io</span>,{' '}
              <span className="text-[#7dd3fc]">LectureMind.AI</span>, and{' '}
              <span className="text-[#ff6b35]">HydroSathi</span>—focus on systems
              where users can inspect the underlying math, trace retrieved sources,
              and interact naturally across languages.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3 border-t border-white/10 text-xs font-mono-tech text-[#9ca3af]">
              <span className="inline-flex items-center gap-1.5 rounded-full metallic-pill px-3 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#ff6b35]" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full metallic-pill px-3 py-1.5">
                Class of {PROFILE.education.graduation}
              </span>
            </div>
          </div>

          {/* Right: Integrated Education & Credentials */}
          <div className="lg:col-span-5 space-y-5">
            <div data-about-education data-about-box className="rounded-3xl metallic-glass p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#7dd3fc] mb-4">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>
              <h3 className="text-base font-medium text-[#f3efe7]">
                {PROFILE.education.degree}
              </h3>
              <p className="mt-1.5 text-sm text-[#a1a1aa] leading-relaxed">
                {PROFILE.education.college}
              </p>
              <p className="mt-3 font-mono-tech text-xs text-[#ff6b35]">
                Expected Graduation · {PROFILE.education.graduation}
              </p>
            </div>

            <div data-about-credentials data-about-box className="rounded-3xl metallic-glass p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#ff6b35] mb-4">
                <Award className="h-4 w-4" />
                <span>Programs &amp; Credentials</span>
              </div>
              <ul className="space-y-2.5">
                {CREDENTIALS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#d4d4d8]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7dd3fc]" />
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
