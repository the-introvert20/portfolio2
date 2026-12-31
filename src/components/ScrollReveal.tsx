import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import './ScrollReveal.css';

interface ScrollRevealProps {
  children: ReactNode;
}

export function ScrollReveal({ children }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [fallbackState, setFallbackState] = useState<'pending' | 'visible'>();

  useLayoutEffect(() => {
    const element = ref.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hasViewTimeline = typeof CSS !== 'undefined' &&
      CSS.supports('animation-timeline: view()') &&
      CSS.supports('animation-range: entry 0% entry 85%');

    if (!element || hasViewTimeline || reducedMotion.matches || !('IntersectionObserver' in window)) return;

    // Keep content already in view visible when loading or following a link.
    if (element.getBoundingClientRect().top < window.innerHeight - 60) return;

    setFallbackState('pending');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setFallbackState('visible');
      observer.disconnect();
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    observer.observe(element);

    const onMotionChange = () => {
      if (reducedMotion.matches) {
        setFallbackState('visible');
        observer.disconnect();
      }
    };
    reducedMotion.addEventListener('change', onMotionChange);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div ref={ref} className="scroll-reveal" data-reveal={fallbackState}>
      {children}
    </div>
  );
}
