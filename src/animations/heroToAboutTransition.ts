import { gsap, ScrollTrigger } from './gsapSetup';

export function initHeroToAboutTransition(root: HTMLElement) {
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference) and (min-height: 561px)', () => {
    const handoff    = root.querySelector<HTMLElement>('[data-hero-handoff]');
    const gate       = handoff?.querySelector<HTMLElement>('#hero');
    const stage      = handoff?.querySelector<HTMLElement>('[data-hero-stage]');
    const portrait   = handoff?.querySelector<HTMLElement>('[data-hero-portrait]');
    const copy       = handoff?.querySelector<HTMLElement>('[data-hero-copy]');
    const observation = handoff?.querySelector<HTMLElement>('[data-hero-observation]');

    // NOTE: [data-about-header] is intentionally NOT touched here.
    // Its reveal is owned exclusively by initAboutScrollSequence in
    // postHeroTransitions.ts. Animating it from two separate
    // ScrollTrigger timelines caused a duplicate/ghost header.
    if (!handoff || !gate || !stage || !portrait || !copy) return;

    root.setAttribute('data-handoff-active', '');

    const introShare = () => {
      const distance = handoff.offsetHeight - window.innerHeight;
      return Math.min(0.9, Math.max(0, (gate.offsetHeight - window.innerHeight) / distance));
    };
    const exitStart = introShare();
    const exitSpan  = 1 - exitStart;
    const zoomEnd   = exitStart + exitSpan * 0.45;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: handoff, start: 'top top', end: '+=240%',
        pin: stage, pinSpacing: false, scrub: 1.35, anticipatePin: 1,
        invalidateOnRefresh: true, refreshPriority: 2,
      },
    });

    // Hold for the intro portion of the gate scroll
    timeline.to({}, { duration: 1 }, 0)
      // Hero copy + portrait zoom out as the user exits the hero
      .to(copy, {
        autoAlpha: 0, filter: 'blur(4px)',
        duration: zoomEnd - exitStart, ease: 'none',
      }, exitStart)
      .to(portrait, {
        scale: 1.85, autoAlpha: 0, filter: 'blur(4px)',
        transformOrigin: '50% 42%',
        duration: zoomEnd - exitStart, ease: 'power2.out',
      }, exitStart);

    if (observation) {
      timeline.to(observation, {
        autoAlpha: 0,
        duration: zoomEnd - exitStart, ease: 'none',
      }, exitStart);
    }

    // Disable pointer events on the stage once the hero has zoomed away.
    // The About header reveal is left entirely to initAboutScrollSequence.
    timeline.set(stage, { pointerEvents: 'none' }, zoomEnd);

    return () => root.removeAttribute('data-handoff-active');
  });
  return () => media.revert();
}

export function watchHeroLayout(root: HTMLElement) {
  let alive = true;
  let frame = 0;
  const refresh = () => {
    if (!alive || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (alive) {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }
    });
  };
  root.addEventListener('load', refresh, true);
  window.addEventListener('load', refresh);
  void document.fonts.ready.then(refresh);
  refresh();
  return () => {
    alive = false;
    cancelAnimationFrame(frame);
    root.removeEventListener('load', refresh, true);
    window.removeEventListener('load', refresh);
  };
}
