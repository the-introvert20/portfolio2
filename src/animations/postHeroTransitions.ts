import { gsap } from 'gsap';

export function initAboutBoxStagger(root: HTMLElement) {
  const aboutBody = root.querySelector<HTMLElement>('[data-about-body]');
  const boxes = Array.from(root.querySelectorAll<HTMLElement>('[data-about-box]'));
  if (!aboutBody || !boxes.length) return;

  const offsets = {
    x: (index: number) => [-36, 36, 30][index] ?? 0,
    y: (index: number) => index === 2 ? 24 : 0,
  };
  gsap.set(boxes, { autoAlpha: 0, ...offsets });
  gsap.timeline({
    scrollTrigger: {
      trigger: aboutBody,
      start: 'top 88%',
      end: 'top 32%',
      scrub: 1.2,
      invalidateOnRefresh: true,
    },
  }).fromTo(boxes, { autoAlpha: 0, ...offsets }, {
    autoAlpha: 1, x: 0, y: 0, duration: 0.45, ease: 'power2.out', stagger: 0.22,
  });
}

/** Creates the post-hero choreography inside the caller's GSAP context. */
export function initPostHeroTransitions(root: HTMLElement) {
  const media = gsap.matchMedia();

  media.add('(prefers-reduced-motion: no-preference)', () => {
    initAboutBoxStagger(root);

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

  media.add('(prefers-reduced-motion: no-preference) and (min-height: 561px) and (min-width: 341px)', () => {
    const track = root.querySelector<HTMLElement>('[data-cube-track]');
    const stage = track?.querySelector<HTMLElement>('[data-cube-stage]');
    const rotor = track?.querySelector<HTMLElement>('[data-cube]');
    if (!track || !stage || !rotor) return;
    const count = Number(track.dataset.cubeCount);
    const step = Number(track.dataset.cubeStep);
    let active = -1;
    const updateFace = (progress: number) => {
      const next = Math.min(count - 1, Math.max(0, Math.round(progress * (count - 1))));
      if (next === active) return;
      active = next;
      track.dataset.activeFace = String(next);
      track.dispatchEvent(new CustomEvent('cube-face-change', { detail: next }));
    };
    gsap.to(rotor, {
      rotationY: -(count - 1) * step, transformStyle: 'preserve-3d', ease: 'none',
      onUpdate() { updateFace(this.progress()); },
      scrollTrigger: {
        trigger: track, pin: stage, start: 'top top',
        end: () => `+=${window.innerHeight * (count - 1)}`,
        scrub: 1, anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: 1,
        onRefresh: (self) => updateFace(self.progress),
      },
    });
  });

  return () => media.revert();
}

