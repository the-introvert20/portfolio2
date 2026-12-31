import { useCallback, useEffect, useState, type RefObject } from 'react';
import { ScrollTrigger } from '../animations/gsapSetup';

export function useFullscreenShortcut(portfolioRootRef: RefObject<HTMLElement | null>) {
  const [isFullscreen, setIsFullscreen] = useState(() => typeof document !== 'undefined' && Boolean(document.fullscreenElement));
  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    } else {
      const target = portfolioRootRef.current ?? document.documentElement;
      if (target.requestFullscreen) void target.requestFullscreen().catch(() => {});
    }
  }, [portfolioRootRef]);

  useEffect(() => {
    let frame = 0;
    const onChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.metaKey || event.ctrlKey || event.altKey || event.key.toLowerCase() !== 'f') return;
      const target = event.target;
      if (target instanceof Element && target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]')) return;
      event.preventDefault();
      toggleFullscreen();
    };
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [toggleFullscreen]);

  return { isFullscreen, toggleFullscreen };
}
