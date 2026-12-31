import { gsap } from './gsapSetup';

/**
 * 02 · Selected Work — "Heading → Cube Rise → Spin → Release".
 *
 * A single pinned timeline owns the showcase stage across one scroll range
 * (timeline progress 0 → 1 mapped to scroll via scrub: 1.2):
 *
 *   0.00 → 0.16  Heading    [data-work-header] fades in (autoAlpha 0 → 1), no drift
 *   0.22 → 0.38  Cube rise  [data-work-cube-wrap] scales up & lifts (0.94 → 1, y 28 → 0)
 *   0.38 → 0.88  Spin       [data-work-cube] rotates through every project face to the last
 *   0.88 → 1.00  Release    [data-work-cube-wrap] scales down & fades out, then unpins into 03 · Toolkit
 *
 * No `once: true` / `clearProps: "transform"` — scrolling back up reverses smoothly.
 * Hero, glass navbar, starfield canvas, About (01) stagger, and sections 03–05 are never touched.
 */
export function initSelectedWorkCube(stageEl: HTMLElement) {
  const media = gsap.matchMedia();

  media.add('(prefers-reduced-motion: reduce)', () => {
    gsap.set(
      '[data-work-header], [data-work-cube-wrap], [data-work-cube]',
      { clearProps: 'all' },
    );
  });

  media.add(
    '(prefers-reduced-motion: no-preference) and (min-height: 561px) and (min-width: 341px)',
    () => {
      const header = stageEl.querySelector<HTMLElement>('[data-work-header]');
      const cubeWrap = stageEl.querySelector<HTMLElement>('[data-work-cube-wrap]');
      const cube = stageEl.querySelector<HTMLElement>('[data-work-cube]');
      if (!cubeWrap || !cube) return;

      const faces = Number(cube.dataset.faces ?? 3);
      const stepAngle = faces <= 4 ? 90 : 360 / faces;
      const targetRotation = -(faces - 1) * stepAngle;

      if (header) gsap.set(header, { autoAlpha: 0, y: 0 });
      gsap.set(cubeWrap, { autoAlpha: 0, scale: 0.94, y: 28 });

      let active = -1;
      const updateFace = (tweenProgress: number) => {
        const next = Math.min(
          faces - 1,
          Math.max(0, Math.round(tweenProgress * (faces - 1))),
        );
        if (next === active) return;
        active = next;
        const track = stageEl.querySelector<HTMLElement>('[data-cube-track]');
        if (track) {
          track.dataset.activeFace = String(next);
          track.dispatchEvent(new CustomEvent('cube-face-change', { detail: next }));
        }
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageEl,
          start: 'top top',
          end: () => `+=${Math.max(3, faces) * window.innerHeight * 0.95}`,
          pin: true,
          anticipatePin: 1,
          scrub: 1.2,
          invalidateOnRefresh: true,
          // Keep the face counter in sync on load / refresh / deep links, where the
          // tween onUpdate may not have fired with the final progress yet.
          onRefresh: (self) => {
            const spinProgress = (self.progress - 0.38) / 0.5;
            updateFace(spinProgress);
          },
        },
      });

      // 1. "02 · Selected Work" + "Projects built for inspection." arrives early.
      if (header) {
        tl.to(header, { autoAlpha: 1, duration: 0.16, ease: 'none' }, 0);
      }

      // 2. Delayed cube entrance — hidden until the heading is readable.
      tl.to(cubeWrap, {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.16,
        ease: 'power2.out',
      }, 0.22);

      // 3. Spin face-by-face to the last project.
      tl.fromTo(
        cube,
        { rotateY: 0 },
        {
          rotateY: targetRotation,
          transformStyle: 'preserve-3d',
          duration: 0.5,
          ease: 'none',
          onUpdate() { updateFace(this.progress()); },
        },
        0.38,
      );

      // 4. Clean exit into 03 · Toolkit.
      tl.to(cubeWrap, { autoAlpha: 0, scale: 0.95, duration: 0.12, ease: 'none' }, 0.88);
    },
  );

  return () => media.revert();
}
