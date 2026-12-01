import type { ReactNode } from "react";
import type { CoverKey } from "@/types";

/**
 * Ilustraciones representativas (arte de portada, no capturas de pantalla).
 * Cada una usa fondo propio fijo para verse igual en tema claro y oscuro.
 */

const mono = { fontFamily: "var(--font-geist-mono), ui-monospace, monospace" } as const;

function Base({ id, from, to, children }: { id: string; from: string; to: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
        <pattern id={`${id}-dots`} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill="#fff" fillOpacity="0.07" />
        </pattern>
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-bg)`} />
      <rect width="800" height="500" fill={`url(#${id}-dots)`} />
      {children}
    </svg>
  );
}

function Chip({ x, y, w, label, color, cls = "cv-float" }: { x: number; y: number; w: number; label: string; color: string; cls?: string }) {
  return (
    <g className={cls}>
      <rect x={x} y={y} width={w} height="34" rx="9" fill="#fff" fillOpacity="0.07" stroke={color} strokeOpacity="0.7" />
      <circle cx={x + 16} cy={y + 17} r="4" fill={color} />
      <text x={x + 30} y={y + 22} fontSize="14" fill="#fff" fillOpacity="0.9" style={mono}>{label}</text>
    </g>
  );
}

function Dolmar() {
  const c = "#ff8a3d";
  const spokes = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);
  const wheel = (cx: number) => (
    <g>
      <circle cx={cx} cy="300" r="96" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="5" />
      <circle cx={cx} cy="300" r="84" fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="1.5" />
      <g className="cv-spin" style={{ animationDuration: "14s" }}>
        {spokes.map((a, i) => (
          <line key={i} x1={cx} y1="300" x2={cx + Math.cos(a) * 90} y2={300 + Math.sin(a) * 90} stroke="#fff" strokeOpacity="0.28" strokeWidth="1.5" />
        ))}
      </g>
      <circle cx={cx} cy="300" r="7" fill={c} />
    </g>
  );
  return (
    <Base id="dl" from="#14161c" to="#23160d">
      <circle cx="400" cy="300" r="230" fill={c} fillOpacity="0.07" />
      {wheel(250)}
      {wheel(550)}
      <g fill="none" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M250 300 L380 300 L340 200 Z" />
        <path d="M380 300 L505 195 L340 200" />
        <path d="M505 195 L550 300" />
        <path d="M505 195 L495 160 L535 156" />
        <path d="M325 188 L365 188" strokeWidth="9" />
      </g>
      <circle cx="380" cy="300" r="15" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="4" />
      <Chip x={520} y={64} w={150} label="Catálogo" color={c} />
      <Chip x={600} y={118} w={130} label="Stock" color="#fff" cls="cv-float-slow" />
      <Chip x={92} y={72} w={130} label="Excel ↑" color={c} cls="cv-float-slow" />
    </Base>
  );
}

function Ligo() {
  const c = "#2dd4bf";
  return (
    <Base id="lg" from="#0a1018" to="#0b2530">
      <g fill="none" stroke={c} strokeOpacity="0.7" strokeWidth="2">
        <path d="M400 250 L270 170" className="cv-dash" />
        <path d="M400 250 L530 170" className="cv-dash" />
        <path d="M400 250 L400 366" className="cv-dash" />
      </g>
      <circle cx="400" cy="250" r="86" fill={c} fillOpacity="0.08" className="cv-pulse" />
      <circle cx="400" cy="250" r="54" fill="#0a1018" stroke={c} strokeWidth="3" />
      <text x="400" y="258" textAnchor="middle" fontSize="26" fill="#fff" style={mono}>{"{ core }"}</text>
      {[
        { x: 70, y: 126, t: "dolmar", s: 1 },
        { x: 530, y: 126, t: "ligo", s: 1 },
        { x: 300, y: 366, t: "tu marca", s: 0.4 },
      ].map((n) => (
        <g key={n.t} className="cv-float-slow">
          <rect x={n.x} y={n.y} width="200" height="88" rx="14" fill="#fff" fillOpacity="0.06" stroke={c} strokeOpacity={n.s} strokeDasharray={n.s < 1 ? "6 6" : undefined} />
          <rect x={n.x + 16} y={n.y + 16} width="56" height="8" rx="4" fill={c} fillOpacity="0.8" />
          <rect x={n.x + 16} y={n.y + 34} width="120" height="6" rx="3" fill="#fff" fillOpacity="0.2" />
          <text x={n.x + 16} y={n.y + 70} fontSize="16" fill="#fff" fillOpacity="0.95" style={mono}>{n.t}</text>
        </g>
      ))}
      <text x="400" y="486" textAnchor="middle" fontSize="13" fill="#fff" fillOpacity="0.5" style={mono}>un código base · varios clientes</text>
    </Base>
  );
}

function Birds() {
  const pink = "#f0a9bf";
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <Base id="bd" from="#1a1208" to="#2b1a14">
      <circle cx="400" cy="230" r="190" fill={pink} fillOpacity="0.06" />
      <path d="M400 330 C 396 400 410 440 400 500" fill="none" stroke="#9bbf8a" strokeWidth="5" strokeLinecap="round" />
      <path d="M402 420 C 450 396 490 400 520 372 C 480 360 440 380 402 420 Z" fill="#9bbf8a" fillOpacity="0.55" />
      <path d="M398 440 C 350 420 320 424 292 398 C 330 386 368 404 398 440 Z" fill="#9bbf8a" fillOpacity="0.4" />
      <g className="cv-flap" style={{ animationDuration: "7s" }}>
        <g transform="translate(400 230)">
          {petals.map((r) => (
            <ellipse key={r} cx="0" cy="-62" rx="34" ry="64" transform={`rotate(${r})`} fill={pink} fillOpacity="0.22" stroke={pink} strokeOpacity="0.85" strokeWidth="2.5" />
          ))}
          {petals.map((r) => (
            <ellipse key={`i${r}`} cx="0" cy="-38" rx="18" ry="34" transform={`rotate(${r + 22})`} fill="#fff" fillOpacity="0.1" stroke="#fff" strokeOpacity="0.35" />
          ))}
          <circle r="22" fill="#e8c26a" fillOpacity="0.9" />
          <circle r="22" fill="none" stroke="#fff" strokeOpacity="0.5" />
        </g>
      </g>
      <Chip x={80} y={96} w={150} label="Naturales" color={pink} />
      <Chip x={590} y={150} w={160} label="Preservadas" color="#e8c26a" cls="cv-float-slow" />
    </Base>
  );
}

function Wjl() {
  const stops = [
    { x: 110, y: 340, t: "Huarmaca" },
    { x: 300, y: 250, t: "Olmos" },
    { x: 510, y: 300, t: "Chiclayo" },
    { x: 700, y: 150, t: "Lima" },
  ];
  const d = "M110 340 C 190 340 220 250 300 250 S 430 300 510 300 S 640 150 700 150";
  return (
    <Base id="wj" from="#0b1a3a" to="#101d4a">
      <rect y="468" width="800" height="10" fill="#e5383b" />
      <rect y="478" width="800" height="10" fill="#fff" fillOpacity="0.9" />
      <rect y="488" width="800" height="12" fill="#2f6bff" />
      <path d={d} fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="16" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#fff" strokeOpacity="0.95" strokeWidth="4" strokeLinecap="round" className="cv-dash" />
      {stops.map((s, i) => (
        <g key={s.t}>
          <circle cx={s.x} cy={s.y} r="22" fill="#e5383b" fillOpacity="0.25" className="cv-pulse" style={{ animationDelay: `${i * 0.5}s` }} />
          <circle cx={s.x} cy={s.y} r="11" fill="#fff" stroke="#e5383b" strokeWidth="5" />
          <text x={s.x} y={s.y + 40} textAnchor="middle" fontSize="19" fill="#fff" style={mono}>{s.t}</text>
        </g>
      ))}
      <g className="cv-float" transform="translate(70 70)">
        <rect width="190" height="40" rx="10" fill="#fff" fillOpacity="0.08" stroke="#2f6bff" />
        <text x="16" y="26" fontSize="15" fill="#fff" style={mono}>Uniendo Familias</text>
      </g>
      <g fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="2.5" transform="translate(600 360)">
        <rect x="0" y="0" width="120" height="48" rx="10" />
        <path d="M0 22 H120 M30 0 V22 M60 0 V22 M90 0 V22" />
        <circle cx="28" cy="52" r="8" fill="#0b1a3a" />
        <circle cx="92" cy="52" r="8" fill="#0b1a3a" />
      </g>
    </Base>
  );
}

function Monarca() {
  const o = "#ff8a00";
  const wing = (
    <g>
      <path d="M400 240 C 330 110, 200 80, 156 146 C 124 198, 220 250, 400 250 Z" fill={o} fillOpacity="0.9" />
      <path d="M400 258 C 330 262, 240 296, 250 360 C 260 412, 352 384, 400 296 Z" fill={o} fillOpacity="0.72" />
      <g fill="none" stroke="#080808" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.85">
        <path d="M400 246 C 330 190, 250 150, 190 140" />
        <path d="M400 248 C 320 232, 250 214, 170 190" />
        <path d="M400 262 C 340 290, 300 320, 262 366" />
      </g>
      <g fill="#fff" fillOpacity="0.9">
        <circle cx="206" cy="150" r="5" />
        <circle cx="178" cy="176" r="4" />
        <circle cx="270" cy="372" r="4" />
      </g>
    </g>
  );
  return (
    <Base id="mc" from="#080808" to="#1a1008">
      <circle cx="400" cy="250" r="210" fill={o} fillOpacity="0.07" />
      <g className="cv-float">
        <g className="cv-flap">
          {wing}
          <g transform="translate(800 0) scale(-1 1)">{wing}</g>
        </g>
        <ellipse cx="400" cy="270" rx="12" ry="82" fill="#fff" fillOpacity="0.92" />
        <path d="M396 190 C 380 150, 360 130, 340 124 M404 190 C 420 150, 440 130, 460 124" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round" />
      </g>
      <text x="90" y="110" fontSize="40" fill={o} fillOpacity="0.5" className="cv-float-slow" style={mono}>{"</>"}</text>
      <text x="610" y="440" fontSize="40" fill="#fff" fillOpacity="0.3" className="cv-float-slow" style={mono}>{"{ }"}</text>
      <text x="400" y="476" textAnchor="middle" fontSize="14" fill="#fff" fillOpacity="0.55" style={mono}>software a medida</text>
    </Base>
  );
}

function Arrmare() {
  const v = "#8b7dff";
  const units = ["Floricultura", "Tecnología", "Imprenta", "Rosas", "Salud", "Consultoría"];
  const pts = units.map((t, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 3;
    return { t, x: 400 + Math.cos(a) * 190, y: 240 + Math.sin(a) * 160 };
  });
  return (
    <Base id="ar" from="#0a0a0a" to="#14122a">
      <g className="cv-spin" style={{ animationDuration: "90s" }}>
        <circle cx="400" cy="240" r="200" fill="none" stroke={v} strokeOpacity="0.35" strokeDasharray="3 9" />
      </g>
      <g className="cv-spin-rev">
        <circle cx="400" cy="240" r="130" fill="none" stroke="#fff" strokeOpacity="0.12" strokeDasharray="2 8" />
      </g>
      {pts.map((p) => (
        <line key={`l${p.t}`} x1="400" y1="240" x2={p.x} y2={p.y} stroke={v} strokeOpacity="0.5" strokeWidth="1.5" />
      ))}
      <circle cx="400" cy="240" r="54" fill="#0a0a0a" stroke={v} strokeWidth="2.5" />
      <circle cx="400" cy="240" r="72" fill={v} fillOpacity="0.08" className="cv-pulse" />
      <text x="400" y="237" textAnchor="middle" fontSize="15" fill="#fff" style={mono}>ARRMARE</text>
      <text x="400" y="256" textAnchor="middle" fontSize="12" fill="#fff" fillOpacity="0.6" style={mono}>GROUP</text>
      {pts.map((p, i) => (
        <g key={p.t} className="cv-float-slow" style={{ animationDelay: `${i * 0.6}s` }}>
          <rect x={p.x - 64} y={p.y - 18} width="128" height="36" rx="18" fill="#0a0a0a" stroke={v} strokeOpacity="0.8" />
          <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="14" fill="#fff" style={mono}>{p.t}</text>
        </g>
      ))}
      <text x="400" y="476" textAnchor="middle" fontSize="14" fill="#fff" fillOpacity="0.55" style={mono}>Orden que Trasciende</text>
    </Base>
  );
}

function Reichs() {
  const g = "#c8a24a";
  const ivory = "#f4efe3";
  const mark = (x: number, y: number) => (
    <g stroke={g} strokeOpacity="0.85" strokeWidth="1.8" fill="none">
      <circle cx={x} cy={y} r="13" />
      <path d={`M${x - 24} ${y} H${x + 24} M${x} ${y - 24} V${y + 24}`} />
    </g>
  );
  return (
    <Base id="rc" from="#111e38" to="#0b1428">
      {mark(60, 60)}
      {mark(740, 60)}
      {mark(60, 440)}
      {mark(740, 440)}
      <g className="cv-float" transform="rotate(-5 350 250)">
        <rect x="190" y="90" width="320" height="330" rx="6" fill={ivory} />
        <path d="M510 90 V140 Q510 150 500 150 H450 Z" fill="#d9d0b8" />
        <rect x="222" y="130" width="130" height="14" rx="3" fill="#111e38" />
        <rect x="222" y="156" width="190" height="14" rx="3" fill="#111e38" />
        <rect x="222" y="196" width="150" height="6" rx="3" fill="#111e38" fillOpacity="0.35" />
        <rect x="222" y="212" width="250" height="6" rx="3" fill="#111e38" fillOpacity="0.35" />
        <rect x="222" y="228" width="210" height="6" rx="3" fill="#111e38" fillOpacity="0.35" />
        <rect x="222" y="300" width="96" height="96" rx="4" fill="none" stroke={g} strokeWidth="3" />
        <path d="M238 380 L270 330 L292 360 L304 344 L318 380 Z" fill={g} fillOpacity="0.85" />
        <rect x="340" y="320" width="128" height="8" rx="4" fill={g} fillOpacity="0.9" />
        <rect x="340" y="340" width="100" height="6" rx="3" fill="#111e38" fillOpacity="0.3" />
      </g>
      <g className="cv-float-slow" style={{ mixBlendMode: "screen" }}>
        <circle cx="600" cy="230" r="52" fill="#00b7eb" fillOpacity="0.7" />
        <circle cx="648" cy="230" r="52" fill="#ec008c" fillOpacity="0.7" />
        <circle cx="624" cy="272" r="52" fill="#ffd400" fillOpacity="0.7" />
      </g>
      <g stroke={g} strokeOpacity="0.55" strokeWidth="1.5">
        {Array.from({ length: 25 }, (_, i) => (
          <line key={i} x1={110 + i * 24} y1="466" x2={110 + i * 24} y2={i % 5 === 0 ? 450 : 458} />
        ))}
      </g>
    </Base>
  );
}

const covers: Record<CoverKey, () => ReactNode> = {
  dolmar: Dolmar,
  ligo: Ligo,
  birds: Birds,
  wjl: Wjl,
  monarcacore: Monarca,
  arrmare: Arrmare,
  reichs: Reichs,
};

export function ProjectCover({ name }: { name: CoverKey }) {
  const Cover = covers[name];
  return <Cover />;
}
