import { useRef } from 'react';
import { initPostHeroTransitions } from '../animations/postHeroTransitions';
import { ScrollTrigger, useGSAP } from '../animations/gsapSetup';
import { AboutSection } from './AboutSection';
import { ProjectShowcase } from './ProjectShowcase';
import { ToolkitMarquee } from './ToolkitMarquee';
import { ExperienceTimeline } from './ExperienceTimeline';
import { ContactBento } from './ContactBento';

export function PostHeroSections() {
  const postHeroRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const root = postHeroRef.current;
    if (!root) return;
    const disposeTransitions = initPostHeroTransitions(root);

    let frame = 0;
    let alive = true;
    const scheduleRefresh = () => {
      if (!alive || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (alive) {
          // Recalculate the pin before measuring sections that follow it.
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        }
      });
    };
    const initialHash = window.location.hash;
    let userInteracted = false;
    const markInteraction = () => { userInteracted = true; };
    const alignHash = (hash: string, behavior: ScrollBehavior) => {
      if (!['#about', '#work', '#toolkit', '#experience', '#contact'].includes(hash)) return;
      const target = document.getElementById(hash.slice(1));
      if (!target || !alive) return;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top, behavior });
    };
    const onHashChange = () => alignHash(window.location.hash, 'instant');
    const interactionEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    interactionEvents.forEach((event) => window.addEventListener(event, markInteraction, { passive: true }));
    window.addEventListener('hashchange', onHashChange);
    void document.fonts.ready.then(() => {
      if (alive && !userInteracted && initialHash && window.location.hash === initialHash) {
        requestAnimationFrame(() => {
          if (alive && !userInteracted) alignHash(initialHash, 'instant');
        });
      }
      // Font metrics are now final — realign all pinned/scrubbed triggers once.
      if (alive) {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }
    });
    let width = root.offsetWidth;
    let height = root.offsetHeight;
    const resizeObserver = new ResizeObserver(() => {
      const nextWidth = root.offsetWidth;
      const nextHeight = root.offsetHeight;
      if (nextWidth !== width || nextHeight !== height) {
        width = nextWidth;
        height = nextHeight;
        scheduleRefresh();
      }
    });
    resizeObserver.observe(root);
    root.addEventListener('load', scheduleRefresh, true);
    window.addEventListener('load', scheduleRefresh);
    void document.fonts.ready.then(scheduleRefresh);
    scheduleRefresh();

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      root.removeEventListener('load', scheduleRefresh, true);
      window.removeEventListener('load', scheduleRefresh);
      window.removeEventListener('hashchange', onHashChange);
      interactionEvents.forEach((event) => window.removeEventListener(event, markInteraction));
      disposeTransitions();
    };
  }, { scope: postHeroRef });

  return (
    <div ref={postHeroRef} data-post-hero>
      <AboutSection />
      <ProjectShowcase />
      <ToolkitMarquee />
      <ExperienceTimeline />
      <ContactBento />
    </div>
  );
}

