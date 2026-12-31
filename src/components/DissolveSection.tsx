import type { ReactNode } from 'react';

interface DissolveSectionProps {
  children: ReactNode;
  className?: string;
  variant?: 'stage' | 'tall';
  transition?: 'dissolve' | 'wipe' | 'cross-dissolve' | 'settle';
}

export function DissolveSection({ children, className = '', variant = 'stage', transition = 'dissolve' }: DissolveSectionProps) {
  return (
    <div
      className={`relative ${className}`}
      data-dissolve-track
      data-variant={variant}
      data-st-section
      data-st-dissolve={transition !== 'wipe' ? '' : undefined}
      data-st-wipe={transition === 'wipe' ? '' : undefined}
      data-st-handoff={transition === 'cross-dissolve' ? '' : undefined}
      data-st-last={transition === 'settle' ? 'true' : undefined}
    >
      <div className="dissolve-in-place" data-dissolve-content>
        <div data-st-exit>{children}</div>
      </div>
    </div>
  );
}
