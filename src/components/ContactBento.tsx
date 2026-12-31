import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './ui/Icons';
import { PROFILE } from '../data/portfolio';
import { DissolveSection } from './DissolveSection';

export function ContactBento() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="relative z-10 py-24 sm:py-32 px-6 sm:px-10">
      <DissolveSection variant="tall" transition="settle">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <div className="flex items-center gap-4">
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#ff6b35]">
              05 · Contact
            </p>
            <span aria-hidden="true" className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((index) => (
                <span key={index} className={`h-px ${index === 5 ? 'w-5 bg-[#ff6b35]' : 'w-2 bg-white/25'}`} />
              ))}
            </span>
          </div>
          <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl tracking-tight text-[#f3efe7]">
            Let&apos;s build something verifiable.
          </h2>
        </div>

        {/* Compact Bento Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-5"
        >
          {/* Primary Email Card */}
          <div className="md:col-span-7 rounded-3xl metallic-glass metallic-glass-hover p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#ff6b35]">
                <Mail className="h-3.5 w-3.5" />
                <span>Direct Email</span>
              </div>
              <p className="mt-3 font-serif-display text-3xl sm:text-4xl text-[#f3efe7] break-all">
                {PROFILE.email}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full bg-[#ff6b35] px-5 py-2.5 text-xs font-medium text-[#050507] hover:bg-[#ff7f50] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-full metallic-pill px-4 py-2.5 text-xs text-[#f3efe7] hover:border-white/25 transition-colors"
              >
                <span>Open mail client</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#9ca3af]" />
              </a>
            </div>
          </div>

          {/* Location & Status Card */}
          <div className="md:col-span-5 rounded-3xl metallic-glass p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#7dd3fc]">
                <MapPin className="h-3.5 w-3.5" />
                <span>Location</span>
              </div>
              <p className="mt-3 text-xl font-medium text-[#f3efe7]">
                {PROFILE.location}
              </p>
              <p className="mt-1.5 text-sm text-[#a1a1aa]">
                Open to AI Engineering &amp; Software Development roles and
                internships.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 font-mono-tech text-xs text-[#9ca3af]">
              {PROFILE.education.college}
            </div>
          </div>

          {/* Social & Résumé Bento Row */}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="md:col-span-4 rounded-3xl metallic-glass metallic-glass-hover p-6 flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl metallic-pill text-[#f3efe7]">
                <GithubIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-[#f3efe7]">GitHub</p>
                <p className="font-mono-tech text-xs text-[#9ca3af]">
                  @the-introvert20
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#9ca3af] group-hover:text-[#ff6b35] transition-colors" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="md:col-span-4 rounded-3xl metallic-glass metallic-glass-hover p-6 flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl metallic-pill text-[#7dd3fc]">
                <LinkedinIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-[#f3efe7]">LinkedIn</p>
                <p className="font-mono-tech text-xs text-[#9ca3af]">
                  Uttam Rawat
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#9ca3af] group-hover:text-[#7dd3fc] transition-colors" />
          </a>

          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="md:col-span-4 rounded-3xl metallic-glass metallic-glass-hover p-6 flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl metallic-pill text-[#ff6b35]">
                <FileText className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-[#f3efe7]">Résumé</p>
                <p className="font-mono-tech text-xs text-[#9ca3af]">
                  /resume.pdf
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#9ca3af] group-hover:text-[#ff6b35] transition-colors" />
          </a>
        </div>
      </div>
      </DissolveSection>
    </section>
  );
}
