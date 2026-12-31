export function FullscreenHud({ isFullscreen, onToggle }: { isFullscreen: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isFullscreen ? 'Exit fullscreen (F)' : 'Enter fullscreen (F)'}
      aria-pressed={isFullscreen}
      title="Press F to toggle fullscreen"
      className="absolute bottom-5 right-6 z-30 inline-flex items-center gap-2 rounded-full metallic-pill px-3 py-2 text-[10px] font-medium tracking-[0.14em] text-[#d4d4d8] tabular-nums"
      style={{ fontFamily: '"Fira Code", ui-monospace, monospace' }}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${isFullscreen ? 'bg-[#7dd3fc]' : 'bg-[#ff6b35]'}`} />
      {isFullscreen ? 'EXIT FULLSCREEN' : 'FULLSCREEN'}
      <kbd className="rounded border border-white/20 px-1.5 py-0.5 text-[#f3efe7]">F</kbd>
    </button>
  );
}
