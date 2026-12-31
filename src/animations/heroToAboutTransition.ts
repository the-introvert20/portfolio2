import { gsap, ScrollTrigger } from './gsapSetup';

export function initHeroToAboutTransition(root: HTMLElement) {
  const media = gsap.matchMedia();

  media.add('(prefers-reduced-motion: no-preference) and (min-height: 561px)', () => {
    const handoff = root.querySelector<HTMLElement>('[data-hero-handoff]');
    const gate = handoff?.querySelector<HTMLElement>('#hero');
    const stage = handoff?.querySelector<HTMLElement>('[data-hero-stage]');
    const portrait = handoff?.querySelector<HTMLElement>('[data-hero-portrait]');
    const copy = handoff?.querySelector<HTMLElement>('[data-hero-copy]');
    const observation = handoff?.querySelector<HTMLElement>('[data-hero-observation]');
    const header = root.querySelector<HTMLElement>('[data-about-header]');
    const body = root.querySelector<HTMLElement>('[data-about-body]');
    if (!handoff || !gate || !stage || !portrait || !copy || !header || !body) return;

    root.setAttribute('data-handoff-active', '');
    // The original gate retains its height and its Framer Motion scroll clock.
    const introShare = () => {
      const distance = handoff.offsetHeight - window.innerHeight;
      return Math.min(0.9, Math.max(0, (gate.offsetHeight - window.innerHeight) / distance));
    };
    const exitStart = introShare();
    const exitSpan = 1 - exitStart;
    const zoomEnd = exitStart + exitSpan * 0.45;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: handoff, start: 'top top', end: '+=240%',
        pin: stage, pinSpacing: false, scrub: 1.35, anticipatePin: 1,
        invalidateOnRefresh: true, refreshPriority: 2,
      },
    });
    timeline.to({}, { duration: 1 }, 0)
      .to(copy, { autoAlpha: 0, filter: 'blur(4px)', duration: zoomEnd - exitStart, ease: 'none' }, exitStart)
      .to(portrait, {
        scale: 1.85, autoAlpha: 0, filter: 'blur(4px)', transformOrigin: '50% 42%',
        duration: zoomEnd - exitStart, ease: 'power2.out',
      }, exitStart);
    if (observation) {
      timeline.to(observation, { autoAlpha: 0, duration: zoomEnd - exitStart, ease: 'none' }, exitStart);
    }
    timeline.set(stage, { pointerEvents: 'none' }, zoomEnd)
      .fromTo(header, { autoAlpha: 0, scale: 0.96, transformOrigin: 'left center' }, {
        autoAlpha: 1, scale: 1, y: 0, duration: exitSpan * 0.27, ease: 'none',
      }, zoomEnd);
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
