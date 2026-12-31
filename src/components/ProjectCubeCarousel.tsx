import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { GithubIcon } from './ui/Icons';
import './ProjectCubeCarousel.css';

interface ProjectCubeCarouselProps {
  projects: ProjectItem[];
  cubeSize?: number;
  onInspect: (project: ProjectItem) => void;
}

export function ProjectCubeCarousel({ projects, cubeSize = 360, onInspect }: ProjectCubeCarouselProps) {
  const trackRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const count = projects.length;
  const step = count <= 4 ? 90 : 360 / count;
  const depthRatio = count <= 4 ? 0.5 : 1 / (2 * Math.tan(Math.PI / count));

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onFaceChange = (event: Event) => setActiveIndex((event as CustomEvent<number>).detail);
    track.addEventListener('cube-face-change', onFaceChange);
    if (track.dataset.activeFace !== undefined) setActiveIndex(Number(track.dataset.activeFace));
    return () => track.removeEventListener('cube-face-change', onFaceChange);
  }, [count]);

  const goToFace = (index: number) => {
    const track = trackRef.current;
    if (!track || count < 2) return;
    // Mirrors showcaseChoreography segments: rise 0.20, spin 0.65, release 0.15 over 2 viewports.
    const faceProgress = 0.2 + (0.65 / (count - 1)) * index;
    const top = window.scrollY + track.getBoundingClientRect().top;
    window.scrollTo({
      top: top + window.innerHeight * 2 * faceProgress,
      behavior: 'smooth',
    });
  };

  const heading = (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
      <div>
        <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#ff6b35]">02 · Selected Work</p>
        <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl tracking-tight text-[#f3efe7]">Projects built for inspection.</h2>
      </div>
      {count > 1 && <p className="cube-scroll-hint text-xs font-mono-tech text-[#9ca3af]">Scroll to rotate</p>}
    </div>
  );

  if (count === 0) return null;

  if (count === 1) {
    return (
      <div className="mx-auto w-full max-w-5xl">
        {heading}
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => <ProjectFace key={project.id} project={project} onInspect={onInspect} />)}
        </div>
      </div>
    );
  }

  const cubeStyle = {
    '--cube-size': `clamp(${cubeSize}px, 48vw, 560px)`,
    '--cube-depth': `calc(var(--cube-size) * ${depthRatio})`,
  } as CSSProperties;

  return (
    <>
    <section
      ref={trackRef}
      data-slot="project-carousel"
      data-cube-track
      data-cube-count={count}
      data-cube-step={step}
      className="cube-track relative w-full"
      style={cubeStyle}
    >
      <div data-cube-stage className="flex h-screen w-full flex-col items-center justify-center px-6 sm:px-10 pt-16">
        <div data-work-header className="w-full max-w-5xl">{heading}</div>
        <div
          data-cube-wrap
          data-work-cube-wrap
          className="relative [width:var(--cube-size)] [height:var(--cube-size)] [perspective:1600px]"
        >
          <div className="absolute inset-0 [transform:translateZ(calc(-1*var(--cube-depth)))] [transform-style:preserve-3d]">
            <div
              data-cube-rotor
              data-cube
              data-faces={count}
              data-work-cube
              className="relative h-full w-full [transform-style:preserve-3d]"
            >
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className="absolute inset-0 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]"
                  style={{ transform: `rotateY(${index * step}deg) translateZ(var(--cube-depth))` }}
                  aria-hidden={index !== activeIndex}
                  inert={index !== activeIndex}
                >
                  <ProjectFace project={project} onInspect={onInspect} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-2" aria-label="Project faces">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              aria-label={`Show ${project.title}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => goToFace(index)}
              className="group flex h-8 items-center rounded-full px-1 focus-visible:outline-2 focus-visible:outline-[#7dd3fc]"
            >
              <span className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${index === activeIndex ? 'w-6 bg-[#ff6b35]' : 'w-1.5 bg-white/30 group-hover:bg-white/60'}`} />
            </button>
          ))}
          <span className="ml-2 font-mono-tech text-xs text-[#9ca3af]" aria-live="polite">
            {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
    <div className="cube-fallback px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto w-full max-w-5xl">
        {heading}
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => <ProjectFace key={project.id} project={project} onInspect={onInspect} />)}
        </div>
      </div>
    </div>
    </>
  );
}

function ProjectFace({ project, onInspect }: { project: ProjectItem; onInspect: (project: ProjectItem) => void }) {
  return (
    <article className="flex h-full w-full flex-col justify-between rounded-2xl border border-white/15 bg-[#0b0e14] p-5 sm:p-7 shadow-2xl">
      <div>
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono-tech text-xs tracking-[0.2em] text-[#ff6b35]">PROJECT {project.index}</p>
          <div className="flex items-center gap-2">
            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub repository`} className="inline-flex h-8 w-8 items-center justify-center rounded-full metallic-pill text-[#a1a1aa] hover:text-[#f3efe7]">
              <GithubIcon className="h-3.5 w-3.5" />
            </a>
            <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live deployment`} className="inline-flex h-8 w-8 items-center justify-center rounded-full metallic-pill text-[#a1a1aa] hover:text-[#f3efe7]">
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
        <h3 className="mt-2 font-serif-display text-3xl text-[#f3efe7]">{project.title}</h3>
        <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-[#b4b4bc]">{project.description}</p>
      </div>
      <div className="mt-3 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((tech) => (
            <span key={tech} className="rounded-full metallic-pill px-2.5 py-1 text-[11px] font-mono-tech text-[#d4d4d8]">{tech}</span>
          ))}
        </div>
        <button type="button" onClick={() => onInspect(project)} className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#f3efe7] hover:text-[#ff6b35] cursor-pointer">
          Inspect details <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
