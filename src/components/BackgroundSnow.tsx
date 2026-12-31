import PixelSnow from './ui/backgrounds/PixelSnow';

export function BackgroundSnow() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    >
      <PixelSnow
        color="#d8dee9"
        skyColors={['#050507', '#08080c', '#050507']}
        density={0.38}
        speed={0.85}
        wind={0.25}
        interactive
        settle={false}
      />
      {/* Subtle radial obsidian vignette for metallic depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(125, 211, 252, 0.045) 0%, rgba(255, 107, 53, 0.025) 32%, rgba(5, 5, 7, 0.78) 78%)',
        }}
      />
    </div>
  );
}
