import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { GithubIcon } from './ui/Icons';
import { useGSAP } from '../animations/gsapSetup';
import { initSelectedWorkCube } from '../animations/showcaseChoreography';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectCubeCarousel } from './ProjectCubeCarousel';

export function ProjectShowcase() {
  const prefersReduced = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const showcaseRef = useRef<HTMLElement>(null);

  // Single pinned timeline scoped to the showcase wrapper (#work).
  // Heading → Cube Rise → Spin → Release; no once/clearProps so it replays both ways.
  useGSAP(() => {
    const root = showcaseRef.current;
    if (!root) return;
    const disposeShowcase = initSelectedWorkCube(root);
    return () => disposeShowcase();
  }, { scope: showcaseRef });

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section ref={showcaseRef} id="work" className={`relative z-10 ${prefersReduced || PROJECTS.length <= 1 ? 'py-24 sm:py-32 px-6 sm:px-10' : ''}`}>
      <ProjectCubeCarousel projects={PROJECTS} cubeSize={360} onInspect={setSelectedProject} />

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl metallic-glass p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#ff6b35]">
                    Project {selectedProject.index}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-serif-display text-4xl text-[#f3efe7]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full metallic-pill text-[#9ca3af] hover:text-[#f3efe7] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#d4d4d8]">
                {selectedProject.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {selectedProject.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-[#a1a1aa]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7dd3fc]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full metallic-pill px-3 py-1 text-xs font-mono-tech text-[#f3efe7]/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ff6b35] px-5 py-2.5 text-xs font-medium text-[#050507] hover:bg-[#ff7f50] transition-colors"
                >
                  <span>Open Live App</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full metallic-pill px-5 py-2.5 text-xs text-[#f3efe7] hover:border-white/25 transition-colors"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>View Source</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

