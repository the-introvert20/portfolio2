/**
 * Icon resolver for the 03 · Technical Toolkit section.
 *
 * Strategy:
 *  - simple-icons via @icons-pack/react-simple-icons for all mainstream brands.
 *  - Inline SVG monograms for niche / internal items (RAG, FAISS, Whisper, etc.)
 *    that have no public icon in simple-icons v13.
 *
 * Every icon is sized to 14×14 px by default so it sits flush with the pill text.
 */

import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiC,
  SiCplusplus,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiStreamlit,
  SiPrisma,
  SiSqlite,
  SiPandas,
  SiNumpy,
  SiPlotly,
  SiGit,
  SiGithub,
  SiVitest,
  SiOllama,
} from '@icons-pack/react-simple-icons';

// ─── Shared props ────────────────────────────────────────────────────────────

const SZ = 14; // px — matches the pill's text cap-height

// ─── Monogram helpers ─────────────────────────────────────────────────────────

function Mono({
  label,
  color = '#7dd3fc',
  size = SZ,
}: {
  label: string;
  color?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <rect width="14" height="14" rx="3" fill={color} fillOpacity="0.15" />
      <text
        x="7"
        y="10"
        textAnchor="middle"
        fill={color}
        fontSize={label.length > 2 ? '5' : '6.5'}
        fontFamily="ui-monospace, SFMono-Regular, monospace"
        fontWeight="600"
        letterSpacing="-0.5"
      >
        {label}
      </text>
    </svg>
  );
}

// ─── VS Code — official mark (two overlapping paths) ─────────────────────────

function VsCodeIcon({ size = SZ }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <mask id="vsc-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M70.9 4.9L41 36.6 17.4 19.2 6 25.3v49.4l11.4 6.1L41 63.4l29.9 31.7L95 83.6V16.4L70.9 4.9zM70 74.4L48.9 50 70 25.6v48.8z"
          fill="white"
        />
      </mask>
      <g mask="url(#vsc-mask)">
        <path
          d="M95 16.4L70.9 4.9 41 36.6 17.4 19.2 6 25.3v49.4l11.4 6.1L41 63.4l29.9 31.7L95 83.6V16.4z"
          fill="#007ACC"
        />
      </g>
    </svg>
  );
}

// ─── SQL — generic database glyph ─────────────────────────────────────────────

function SqlIcon({ size = SZ }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <ellipse cx="7" cy="4" rx="4.5" ry="1.8" stroke="#7dd3fc" strokeWidth="1.1" />
      <path d="M2.5 4v3c0 1 2 1.8 4.5 1.8S11.5 8 11.5 7V4" stroke="#7dd3fc" strokeWidth="1.1" />
      <path d="M2.5 7v3c0 1 2 1.8 4.5 1.8S11.5 11 11.5 10V7" stroke="#7dd3fc" strokeWidth="1.1" />
    </svg>
  );
}

// ─── REST APIs — plug/connector glyph ─────────────────────────────────────────

function RestIcon({ size = SZ }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <rect x="1.5" y="5" width="3.5" height="4" rx="1" stroke="#7dd3fc" strokeWidth="1.1" />
      <rect x="9" y="5" width="3.5" height="4" rx="1" stroke="#7dd3fc" strokeWidth="1.1" />
      <line x1="5" y1="7" x2="9" y2="7" stroke="#7dd3fc" strokeWidth="1.1" />
      <line x1="3" y1="5" x2="3" y2="3.5" stroke="#7dd3fc" strokeWidth="1.1" />
      <line x1="11" y1="9" x2="11" y2="10.5" stroke="#7dd3fc" strokeWidth="1.1" />
    </svg>
  );
}

// ─── Google OAuth — Google-coloured G ─────────────────────────────────────────

function GoogleIcon({ size = SZ }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M12.8 7.14c0-.45-.04-.88-.11-1.3H7v2.46h3.26a2.78 2.78 0 0 1-1.21 1.82v1.52h1.95c1.14-1.05 1.8-2.6 1.8-4.5z"
        fill="#4285F4"
      />
      <path
        d="M7 13c1.64 0 3.01-.54 4.01-1.46l-1.95-1.52C8.51 10.5 7.82 10.73 7 10.73c-1.58 0-2.92-1.07-3.4-2.5H1.6v1.57A6 6 0 0 0 7 13z"
        fill="#34A853"
      />
      <path
        d="M3.6 8.23A3.6 3.6 0 0 1 3.41 7c0-.43.07-.85.19-1.23V4.2H1.6A6 6 0 0 0 1 7c0 .97.23 1.88.6 2.8l2-.57z"
        fill="#FBBC05"
      />
      <path
        d="M7 3.27c.9 0 1.7.31 2.33.91l1.74-1.74A6 6 0 0 0 7 1 6 6 0 0 0 1.6 4.2L3.6 5.77C4.08 4.34 5.42 3.27 7 3.27z"
        fill="#EA4335"
      />
    </svg>
  );
}

// ─── RAG — retrieval chain glyph ──────────────────────────────────────────────

function RagIcon({ size = SZ }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      {/* doc */}
      <rect x="1.5" y="2" width="4" height="5" rx="0.8" stroke="#ff6b35" strokeWidth="1.1" />
      <line x1="2.5" y1="3.8" x2="4.5" y2="3.8" stroke="#ff6b35" strokeWidth="0.9" />
      <line x1="2.5" y1="5.2" x2="4.5" y2="5.2" stroke="#ff6b35" strokeWidth="0.9" />
      {/* arrow */}
      <line x1="5.5" y1="4.5" x2="8.5" y2="4.5" stroke="#7dd3fc" strokeWidth="1.1" strokeDasharray="1.5 1" />
      <polyline points="7.5,3.5 8.5,4.5 7.5,5.5" stroke="#7dd3fc" strokeWidth="1.1" fill="none" />
      {/* brain / LLM bubble */}
      <circle cx="11" cy="10" r="2.3" stroke="#7dd3fc" strokeWidth="1.1" />
      <line x1="8.5" y1="4.5" x2="9.5" y2="8.5" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="1.5 1" />
    </svg>
  );
}

// ─── FAISS — vector-index glyph ───────────────────────────────────────────────

function FaissIcon({ size = SZ }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      {/* cluster dots */}
      <circle cx="3.5" cy="4" r="1.3" fill="#7dd3fc" fillOpacity="0.8" />
      <circle cx="7" cy="2.5" r="1.3" fill="#7dd3fc" fillOpacity="0.8" />
      <circle cx="10.5" cy="4" r="1.3" fill="#7dd3fc" fillOpacity="0.8" />
      <circle cx="5" cy="8" r="1.3" fill="#ff6b35" fillOpacity="0.8" />
      <circle cx="9" cy="8" r="1.3" fill="#ff6b35" fillOpacity="0.8" />
      <circle cx="7" cy="11.5" r="1.3" fill="#7dd3fc" fillOpacity="0.6" />
      {/* connectors */}
      <line x1="3.5" y1="4" x2="5" y2="8" stroke="#7dd3fc" strokeWidth="0.7" strokeOpacity="0.5" />
      <line x1="7" y1="2.5" x2="5" y2="8" stroke="#7dd3fc" strokeWidth="0.7" strokeOpacity="0.5" />
      <line x1="7" y1="2.5" x2="9" y2="8" stroke="#7dd3fc" strokeWidth="0.7" strokeOpacity="0.5" />
      <line x1="10.5" y1="4" x2="9" y2="8" stroke="#7dd3fc" strokeWidth="0.7" strokeOpacity="0.5" />
      <line x1="5" y1="8" x2="7" y2="11.5" stroke="#7dd3fc" strokeWidth="0.7" strokeOpacity="0.5" />
      <line x1="9" y1="8" x2="7" y2="11.5" stroke="#7dd3fc" strokeWidth="0.7" strokeOpacity="0.5" />
    </svg>
  );
}

// ─── SentenceTransformers — HuggingFace-ish icon (no si entry for ST directly) ─

function SentenceTransformersIcon({ size = SZ }: { size?: number }) {
  // Two stacked sentence bars feeding into a vector arrow
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <rect x="1" y="2.5" width="6" height="2" rx="0.8" fill="#7dd3fc" fillOpacity="0.7" />
      <rect x="1" y="5.5" width="4.5" height="2" rx="0.8" fill="#7dd3fc" fillOpacity="0.5" />
      <line x1="8" y1="4.5" x2="12" y2="7" stroke="#ff6b35" strokeWidth="1.1" />
      <polyline points="10.5,6 12,7 10.5,8" stroke="#ff6b35" strokeWidth="1.1" fill="none" />
      <circle cx="7" cy="10.5" r="1.8" stroke="#7dd3fc" strokeWidth="1.1" />
      <line x1="7" y1="8.7" x2="7" y2="7.5" stroke="#7dd3fc" strokeWidth="1" />
    </svg>
  );
}

// ─── Whisper — waveform glyph ─────────────────────────────────────────────────

function WhisperIcon({ size = SZ }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <line x1="1.5" y1="7" x2="1.5" y2="7" stroke="#7dd3fc" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="3.5" y1="5.5" x2="3.5" y2="8.5" stroke="#7dd3fc" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="5.5" y1="3.5" x2="5.5" y2="10.5" stroke="#7dd3fc" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="7" y1="2" x2="7" y2="12" stroke="#ff6b35" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="8.5" y1="3.5" x2="8.5" y2="10.5" stroke="#7dd3fc" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="10.5" y1="5.5" x2="10.5" y2="8.5" stroke="#7dd3fc" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="12.5" y1="7" x2="12.5" y2="7" stroke="#7dd3fc" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

// ─── IBM (watsonx.ai / Granite / Cloud / Watson Assistant) ────────────────────

function IbmIcon({ size = SZ }: { size?: number }) {
  // IBM 8-bar wordmark approximation
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      {/* I */}
      <rect x="1" y="4" width="2" height="1.2" rx="0.3" fill="#006699" />
      <rect x="1" y="6.4" width="2" height="1.2" rx="0.3" fill="#006699" />
      <rect x="1" y="8.8" width="2" height="1.2" rx="0.3" fill="#006699" />
      {/* B */}
      <rect x="4" y="4" width="2.8" height="1.2" rx="0.3" fill="#006699" />
      <rect x="4" y="6.4" width="2.4" height="1.2" rx="0.3" fill="#006699" />
      <rect x="4" y="8.8" width="2.8" height="1.2" rx="0.3" fill="#006699" />
      {/* M */}
      <rect x="7.8" y="4" width="4.2" height="1.2" rx="0.3" fill="#006699" />
      <rect x="7.8" y="6.4" width="4.2" height="1.2" rx="0.3" fill="#006699" />
      <rect x="7.8" y="8.8" width="4.2" height="1.2" rx="0.3" fill="#006699" />
    </svg>
  );
}

// ─── Pega — stylised P monogram ───────────────────────────────────────────────

function PegaIcon({ size = SZ }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M3 2.5h4.5a2.5 2.5 0 0 1 0 5H3V2.5z"
        stroke="#00A6E0"
        strokeWidth="1.2"
        fill="none"
      />
      <line x1="3" y1="7.5" x2="3" y2="11.5" stroke="#00A6E0" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

// ─── Groq — angular chip glyph ────────────────────────────────────────────────

function GroqIcon({ size = SZ }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <circle cx="7" cy="7" r="4.5" stroke="#f55036" strokeWidth="1.2" />
      <circle cx="7" cy="7" r="2" fill="#f55036" fillOpacity="0.7" />
      <line x1="7" y1="2.5" x2="7" y2="1" stroke="#f55036" strokeWidth="1" />
      <line x1="11.5" y1="7" x2="13" y2="7" stroke="#f55036" strokeWidth="1" />
    </svg>
  );
}

// ─── Public icon map ──────────────────────────────────────────────────────────

type IconComponent = React.ComponentType<{ size?: number; color?: string }>;

const SIZE = SZ;

// Wrapper to normalise simple-icons props (they take `size` and `color`)
function si(
  Component: IconComponent,
  color: string
): (props: { size?: number }) => React.JSX.Element {
  return ({ size = SIZE }) => (
    <Component size={size} color={color} />
  );
}

export const TOOLKIT_ICON_MAP: Record<string, (props: { size?: number }) => React.JSX.Element> = {
  // Languages
  Python:              si(SiPython,      '#3776AB'),
  TypeScript:          si(SiTypescript,  '#3178C6'),
  JavaScript:          si(SiJavascript,  '#F7DF1E'),
  SQL:                 ({ size }) => <SqlIcon size={size} />,
  C:                   si(SiC,           '#A8B9CC'),
  'C++':               si(SiCplusplus,   '#00599C'),

  // Frontend
  React:               si(SiReact,       '#61DAFB'),
  'Next.js':           si(SiNextdotjs,   '#ffffff'),
  'Tailwind CSS':      si(SiTailwindcss, '#06B6D4'),
  Streamlit:           si(SiStreamlit,   '#FF4B4B'),

  // Backend & data
  'REST APIs':         ({ size }) => <RestIcon size={size} />,
  Prisma:              si(SiPrisma,      '#2D3748'),
  SQLite:              si(SiSqlite,      '#003B57'),
  Pandas:              si(SiPandas,      '#150458'),
  NumPy:               si(SiNumpy,       '#013243'),
  Plotly:              si(SiPlotly,      '#3F4F75'),
  'Google OAuth 2.0':  ({ size }) => <GoogleIcon size={size} />,

  // AI / ML
  RAG:                 ({ size }) => <RagIcon size={size} />,
  FAISS:               ({ size }) => <FaissIcon size={size} />,
  SentenceTransformers:({ size }) => <SentenceTransformersIcon size={size} />,
  Whisper:             ({ size }) => <WhisperIcon size={size} />,
  Ollama:              si(SiOllama,      '#ffffff'),
  Groq:                ({ size }) => <GroqIcon size={size} />,
  'IBM watsonx.ai':    ({ size }) => <IbmIcon size={size} />,
  'IBM Granite':       ({ size }) => <IbmIcon size={size} />,
  'Watson Assistant':  ({ size }) => <IbmIcon size={size} />,

  // Tools & platforms
  Git:                 si(SiGit,         '#F05032'),
  GitHub:              si(SiGithub,      '#ffffff'),
  'VS Code':           ({ size }) => <VsCodeIcon size={size} />,
  Vitest:              si(SiVitest,      '#6E9F18'),
  Pega:                ({ size }) => <PegaIcon size={size} />,
  'IBM Cloud':         ({ size }) => <IbmIcon size={size} />,
};

/** Returns the icon for a pill label, or null if none is mapped. */
export function ToolkitIcon({ label, size = SZ }: { label: string; size?: number }) {
  const Icon = TOOLKIT_ICON_MAP[label];
  if (!Icon) return null;
  return <Icon size={size} />;
}
