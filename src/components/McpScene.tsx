import { useId } from 'react';

/**
 * Illustrative cover for the MCP project: Clawd on top, an MCP hub, and a segmented
 * CRM ring below, joined by animated data beams. Pure SVG, so it follows the card's 3D
 * transform and costs no WebGL context.
 *
 * The live 3D pet docks onto [data-clawd-dock] (see ClaudePet). The SVG Clawd shows
 * whenever the live one is not there: side cards, the dialog, or a hidden/unloaded pet.
 */

const CX = 150, CY = 252, RX = 112, RY = 54, IX = 62, IY = 30, H = 22;
const SEGMENTS = [
  { color: '#6f7fd8', icon: 'M-7 7a7 6 0 0 1 14 0M0-1a4 4 0 1 0 0-8 4 4 0 0 0 0 8' }, // contact
  { color: '#4aa8e0', icon: 'M-8 8V1M-2.5 8V-4M3 8V-1M8.5 8V-8' }, // chart
  { color: '#52b89a', icon: 'M-9-6H9V6H-9ZM-9-6 0 1 9-6' }, // mail
  { color: '#e3a83f', icon: 'M-6-9H3L7-5V9H-6ZM-3-1H4M-3 4H4' }, // quote
  { color: '#d97757', icon: 'M-9 0-3 6 9-6' }, // task
  { color: '#b277c9', icon: 'M-9-7H9V4H-1L-5 8V4H-9Z' }, // conversation
];
const STEP = (Math.PI * 2) / SEGMENTS.length;
const GAP = 0.045;
const START = -Math.PI / 2 - STEP / 2;

const pt = (a: number, rx: number, ry: number, dy = 0) => `${(CX + rx * Math.cos(a)).toFixed(2)} ${(CY + dy + ry * Math.sin(a)).toFixed(2)}`;

const shapes = SEGMENTS.map((s, i) => {
  const a = START + i * STEP + GAP;
  const b = START + (i + 1) * STEP - GAP;
  const m = (a + b) / 2;
  return {
    ...s,
    top: `M${pt(a, RX, RY)}A${RX} ${RY} 0 0 1 ${pt(b, RX, RY)}L${pt(b, IX, IY)}A${IX} ${IY} 0 0 0 ${pt(a, IX, IY)}Z`,
    outer: `M${pt(a, RX, RY)}A${RX} ${RY} 0 0 1 ${pt(b, RX, RY)}L${pt(b, RX, RY, H)}A${RX} ${RY} 0 0 0 ${pt(a, RX, RY, H)}Z`,
    inner: `M${pt(a, IX, IY)}A${IX} ${IY} 0 0 1 ${pt(b, IX, IY)}L${pt(b, IX, IY, H)}A${IX} ${IY} 0 0 0 ${pt(a, IX, IY, H)}Z`,
    mx: CX + ((RX + IX) / 2) * Math.cos(m),
    my: CY + ((RY + IY) / 2) * Math.sin(m),
    depth: Math.sin(m),
  };
}).sort((x, y) => x.depth - y.depth); // back to front

export default function McpScene({ always = false, className = '' }: { always?: boolean; className?: string }) {
  const id = useId();
  return (
    <svg
      viewBox={always ? '0 10 300 330' : '0 0 300 460'}
      preserveAspectRatio="xMidYMin slice"
      className={`mcp-scene ${always ? 'mcp-always' : ''} ${className}`}
      role="img"
      aria-label="Ilustración: Claude conectado a un CRM mediante un servidor MCP"
    >
      <defs>
        <radialGradient id={`${id}bg`} cx="50%" cy="24%" r="85%">
          <stop offset="0" stopColor="#4a2a22" />
          <stop offset=".45" stopColor="#1b1526" />
          <stop offset="1" stopColor="#07070c" />
        </radialGradient>
        <radialGradient id={`${id}aura`}>
          <stop offset="0" stopColor="#ffb08a" stopOpacity=".75" />
          <stop offset=".5" stopColor="#d97757" stopOpacity=".28" />
          <stop offset="1" stopColor="#d97757" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}disc`} x1="0" x2="1">
          <stop offset="0" stopColor="#f3efe8" />
          <stop offset="1" stopColor="#f0a27f" />
        </linearGradient>
      </defs>

      <rect width="300" height="460" fill={`url(#${id}bg)`} />
      {Array.from({ length: 34 }, (_, i) => (
        <circle key={i} cx={(i * 83) % 300} cy={(i * 137) % 340} r={0.5 + (i % 3) * 0.35} fill="#fff" opacity={0.15 + (i % 4) * 0.12} />
      ))}

      {/* aura */}
      <g className="mcp-aura">
        <circle className="mcp-pulse" cx="150" cy="105" r="86" fill={`url(#${id}aura)`} />
        <circle className="mcp-orbit" cx="150" cy="105" r="72" fill="none" stroke="#ffb08a" strokeWidth="1" strokeDasharray="3 9" />
        <circle className="mcp-orbit mcp-orbit-rev" cx="150" cy="105" r="60" fill="none" stroke="#d97757" strokeWidth="1.2" strokeDasharray="60 22 8 22" />
      </g>

      {/* CRM ring */}
      <g>
        <ellipse cx={CX} cy={CY + H + 8} rx={RX + 10} ry={RY + 4} fill="#000" opacity=".45" />
        {shapes.filter((s) => s.depth < 0.1).map((s) => (
          <path key={s.inner} d={s.inner} fill={s.color} style={{ filter: 'brightness(.45)' }} />
        ))}
        {shapes.filter((s) => s.depth > -0.1).map((s) => (
          <path key={s.outer} d={s.outer} fill={s.color} style={{ filter: 'brightness(.6)' }} />
        ))}
        {shapes.map((s, i) => (
          <g key={s.top} className="mcp-seg" style={{ animationDelay: `${i * 0.35}s` }}>
            <path d={s.top} fill={s.color} />
            <path d={s.icon} transform={`translate(${s.mx} ${s.my}) scale(.95 .62)`} fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        <path d={`M${CX - 50} ${CY - 6}A50 24 0 0 0 ${CX + 50} ${CY - 6}V${CY + 8}A50 24 0 0 1 ${CX - 50} ${CY + 8}Z`} fill="#8f4a33" />
        <ellipse cx={CX} cy={CY - 6} rx="50" ry="24" fill={`url(#${id}disc)`} />
        <text x={CX} y={CY + 2} textAnchor="middle" fontSize="23" fontWeight="800" letterSpacing="2" fill="#1b1526" style={{ fontFamily: 'var(--font-sans)' }}>
          CRM
        </text>
      </g>

      {/* connection: Clawd -> MCP hub -> CRM */}
      <g className="mcp-beams" fill="none" strokeLinecap="round">
        <path d="M150 140V172" />
        <path d={`M138 188C112 196 92 208 ${CX - 78} ${CY - 22}`} />
        <path d={`M150 190V${CY - 34}`} />
        <path d={`M162 188C188 196 208 208 ${CX + 78} ${CY - 22}`} />
      </g>
      <rect x="120" y="171" width="60" height="20" rx="10" fill="#140f1c" stroke="#ffb08a" strokeWidth="1" />
      <text x="151" y="185" textAnchor="middle" fontSize="11" fontWeight="600" letterSpacing="2.5" fill="#ffd9c7" style={{ fontFamily: 'var(--font-mono)' }}>
        MCP
      </text>

      {/* dock for the live pet (invisible) + static stand-in */}
      <rect data-clawd-dock x="95" y="50" width="110" height="110" fill="none" />
      <g className="mcp-static">
        <path d="M128 126v13h8v-13zM164 126v13h8v-13z" fill="#b85f42" />
        <rect x="106" y="99" width="12" height="17" rx="2" fill="#c9694a" />
        <rect x="182" y="99" width="12" height="17" rx="2" fill="#c9694a" />
        <rect x="116" y="82" width="68" height="46" rx="6" fill="#d97757" />
        <rect x="116" y="82" width="68" height="10" rx="5" fill="#e8916f" />
        <rect x="133" y="95" width="6" height="14" fill="#141414" />
        <rect x="161" y="95" width="6" height="14" fill="#141414" />
      </g>
    </svg>
  );
}
