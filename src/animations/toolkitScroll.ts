import { gsap } from "./gsapSetup";
import { ScrollTrigger } from "./gsapSetup";

export function initToolkitScroll(sectionEl: HTMLElement) {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set("[data-tk-line], [data-tk-pill], [data-tk-row]", {
        clearProps: "all",
      });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const rows = gsap.utils.toArray<HTMLElement>("[data-tk-row]", sectionEl);

      rows.forEach((row, i) => {
        const line = row.querySelector<HTMLElement>("[data-tk-line]");
        const pills = row.querySelectorAll<HTMLElement>("[data-tk-pill]");
        // Even rows drift left→right, odd rows right→left
        const dir = i % 2 === 0 ? -1 : 1;

        // 1. Divider line scrubs across — wider window, heavier scrub
        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top 92%",
                end: "top 42%",
                scrub: 1.6,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // 2. Pills fade + tiny horizontal drift in, then reverse on scroll-up
        //    power3.out feels weighted rather than snappy; y kept at ±4px
        if (pills.length) {
          gsap.fromTo(
            pills,
            { autoAlpha: 0, x: dir * 10, y: 4 },
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              duration: 0.55,
              stagger: 0.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                end: "top 38%",
                toggleActions: "play none none reverse",
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // 3. Subtle parallax drift as the row passes the viewport
        //    Capped at ±10px so badges never slide out of alignment on reverse
        gsap.fromTo(
          row,
          { x: dir * -10 },
          {
            x: dir * 10,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.8,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    });
  }, sectionEl);

  return () => ctx.revert();
}

export { ScrollTrigger };
