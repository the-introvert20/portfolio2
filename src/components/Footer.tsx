import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="relative z-10 py-12 px-6 sm:px-10 border-t border-white/10 text-xs font-mono-tech text-[#9ca3af]">
      <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <span className="text-[#f3efe7]">{PROFILE.name}</span> · {PROFILE.role}
        </div>
        <div className="flex items-center gap-4">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f3efe7] transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f3efe7] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f3efe7] transition-colors"
          >
            Résumé
          </a>
          <a
            href="#hero"
            className="hover:text-[#ff6b35] transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
