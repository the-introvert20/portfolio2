import { gsap } from 'gsap';

/**
 * About section (01) — pinned, beat-driven scrub sequence.
 *
 * Pins the section at the top of the viewport for 260 % of its own
 * height so the scroll wheel fully controls pacing, even on fast
 * trackpads.  Explicit pauses between beats give the reader time to
 * absorb each piece before the next one arrives.
 *
 * Timeline positions (virtual 0 → 1, mapped linearly onto the scrub):
 *
 *   0.00 → 0.16   [data-about-header]    fade in            (autoAlpha 0→1)
 *   — pause 0.08 —
 *   0.24 → 0.48   [data-about-bio]       slide from left    (x -72→0)
 *   — pause 0.08 —
 *   0.56 → 0.74   [data-about-education] slide from right   (x  72→0)
 *   — pause 0.06 —
 *   0.80 → 0.96   [data-about-certs]     slide from right   (x  72→0)
 *   0.96 → 1.00   hold — natural gap before unpin
 *
 * ScrollTrigger:
 *   pin: true  |  start: "top top"  |  end: "+=260%"
 *   anticipatePin: 1  |  scrub: 2.2  |  invalidateOnRefresh: true
 *
 * Rules kept:
 *   • No once: true
 *   • No clearProps: "transform"
 *   • Fully reversible — fromTo holds both states at all times
 *   • gsap.set calls are inside the matchMedia callback so
 *     reduced-motion users see all elements visible immediately
 */
export function initAboutScrollSequence(root: HTMLElement) {
  const section = root.querySelector<HTMLElement>('#about');
  const track   = root.querySelector<HTMLElement>('[data-about-track]');
  const header  = root.querySelector<HTMLElement>('[data-about-header]');
  const bio     = root.querySelector<HTMLElement>('[data-about-bio]');
  const edu     = root.querySelector<HTMLElement>('[data-about-education]');
  const certs   = root.querySelector<HTMLElement>('[data-about-certs]');

  if (!section || !track || !header || !bio || !edu || !certs) return;

  // Hide all four before the pin window opens.
  // autoAlpha = opacity + visibility, keeping invisible items out of tab order.
  gsap.set([header, bio, edu, certs], { autoAlpha: 0 });
  gsap.set(bio,   { x: -72 });
  gsap.set(edu,   { x:  72 });
  gsap.set(certs, { x:  72 });

  const tl = gsap.timeline({
    onUpdate() {
      // Disable pointer-events on the content wrapper once it has
      // dissolved far enough that clicks would ghost through to the
      // section below.  Runs on every scrub tick, reversible.
      const opacity = Number(gsap.getProperty(track, 'opacity'));
      track.style.pointerEvents = opacity < 0.05 ? 'none' : '';
    },
    scrollTrigger: {
      trigger:             section,
      pin:                 true,
      start:               'top top',
      end:                 '+=260%',
      anticipatePin:       1,
      scrub:               2.2,
      invalidateOnRefresh: true,
    },
  });

  // Beat 1 — header fades in (0.00 → 0.16)
  tl.fromTo(
    header,
    { autoAlpha: 0, y: 0 },
    { autoAlpha: 1, y: 0, ease: 'none', duration: 0.16 },
    0,
  );

  // pause 0.16 → 0.24

  // Beat 2 — bio slides from left (0.24 → 0.48)
  tl.fromTo(
    bio,
    { autoAlpha: 0, x: -72 },
    { autoAlpha: 1, x: 0, ease: 'power2.out', duration: 0.24 },
    0.24,
  );

  // pause 0.48 → 0.56

  // Beat 3 — education slides from right (0.56 → 0.74)
  tl.fromTo(
    edu,
    { autoAlpha: 0, x: 72 },
    { autoAlpha: 1, x: 0, ease: 'power2.out', duration: 0.18 },
    0.56,
  );

  // pause 0.74 → 0.80

  // Beat 4 — certs slides from right (0.80 → 0.96)
  tl.fromTo(
    certs,
    { autoAlpha: 0, x: 72 },
    { autoAlpha: 1, x: 0, ease: 'power2.out', duration: 0.16 },
    0.80,
  );

  // Hold 0.96 → 1.00: anchor total duration so the scrub holds
  // fully-revealed state briefly before unpinning into 02 · Work.
  // Exit 1.00 → 1.18: dissolve the whole track in place — no y motion,
  // no scale, just autoAlpha + blur so the section fades where it sits.
  tl.fromTo(
    track,
    { autoAlpha: 1, filter: 'blur(0px)', y: 0 },
    { autoAlpha: 0, filter: 'blur(5px)', y: 0, ease: 'none', duration: 0.18 },
    1.0,
  );
}

/** Creates the post-hero choreography inside the caller's GSAP context. */
export function initPostHeroTransitions(root: HTMLElement) {
  const media = gsap.matchMedia();

  media.add('(prefers-reduced-motion: no-preference)', () => {
    // ── About (01) pinned beat sequence ───────────────────────────
    initAboutScrollSequence(root);

    const wipe = root.querySelector<HTMLElement>('[data-st-wipe]');

    root.querySelectorAll<HTMLElement>('[data-st-section]').forEach((track) => {
      const content = track.querySelector<HTMLElement>('[data-dissolve-content]');
      const exit = track.querySelector<HTMLElement>('[data-st-exit]');
      if (!content || !exit) return;
      const last = track.dataset.stLast === 'true';
      const isWipe = track.hasAttribute('data-st-wipe');
      const handoff = track.hasAttribute('data-st-handoff') && wipe;
      const updateHitTesting = () => {
        const rect = track.getBoundingClientRect();
        const opacity = Number(gsap.getProperty(content, 'opacity'));
        const exitOpacity = Number(gsap.getProperty(exit, 'opacity'));
        content.style.pointerEvents = opacity * exitOpacity <= 0.001 || rect.bottom <= 72 || rect.top >= window.innerHeight
          ? 'none' : 'auto';
      };

      gsap.set(content, { y: 0, pointerEvents: 'none' });

      if (isWipe) {
        const rows = Array.from(content.querySelectorAll<HTMLElement>('[data-st-reveal]'));
        const cards = Array.from(content.querySelectorAll<HTMLElement>('[data-st-card]'));
        gsap.timeline({
          onUpdate: updateHitTesting,
          scrollTrigger: {
            trigger: track, start: 'top 90%', end: 'top 28%',
            scrub: 0.9, invalidateOnRefresh: true, onRefresh: updateHitTesting,
          },
        })
          .fromTo(content,
            { clipPath: 'inset(0% 0% 100% 0%)', autoAlpha: 0.2, y: 0 },
            { clipPath: 'inset(0% 0% 0% 0%)', autoAlpha: 1, y: 0, duration: 1, ease: 'none' }, 0)
          .fromTo(rows, { autoAlpha: 0, y: 0 }, {
            autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'none',
          }, 0.2)
          .fromTo(cards, { autoAlpha: 0 }, {
            autoAlpha: 1, duration: 0.45, stagger: { amount: 0.3 }, ease: 'none',
          }, 0.2);
      } else {
        gsap.timeline({
          onUpdate: updateHitTesting,
          scrollTrigger: {
            trigger: handoff || track,
            start: handoff ? 'bottom 180px' : 'top 90%',
            end: handoff ? 'bottom -72px' : last ? 'top 35%' : 'top 55%',
            scrub: 0.8, invalidateOnRefresh: true, onRefresh: updateHitTesting,
          },
        }).fromTo(content,
          { autoAlpha: 0, scale: last ? 0.98 : handoff ? 1 : 0.96, filter: handoff ? 'blur(0px)' : 'blur(8px)', y: 0 },
          { autoAlpha: 1, scale: 1, filter: 'blur(0px)', y: 0, ease: 'none' },
        );
      }

      if (!last) {
        gsap.timeline({
          onUpdate: updateHitTesting,
          scrollTrigger: {
            trigger: track, start: isWipe ? 'bottom 320px' : 'bottom 140px',
            end: isWipe ? 'bottom 180px' : 'bottom 72px',
            scrub: true, invalidateOnRefresh: true, onRefresh: updateHitTesting,
          },
        }).fromTo(exit,
          { autoAlpha: 1, scale: 1, filter: 'blur(0px)', y: 0 },
          { autoAlpha: 0, scale: 1.03, filter: 'blur(6px)', y: 0, ease: 'none', immediateRender: false },
        );
      }
    });

    const experience = root.querySelector<HTMLElement>('[data-experience-track]');
    const line = root.querySelector<HTMLElement>('[data-experience-line]');
    if (experience && line) {
      gsap.fromTo(line, { scaleY: 0, transformOrigin: 'top' }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: experience, start: 'top 75%', end: 'bottom 65%', scrub: true, invalidateOnRefresh: true },
      });
    }
  });

  return () => media.revert();
}
