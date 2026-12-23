/**
 * Christmas decoration: a fairy-light garland under the header and a cluster of
 * network-style trees on the home page. Both are purely decorative (aria-hidden),
 * hidden by CSS unless <html data-season="christmas"> is set (see app/lib/season.ts).
 *
 * All geometry is computed here from fixed numbers, so the pre-rendered HTML and the
 * browser render are identical.
 */
import type { ReactNode } from 'react';

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Glow + gradients. Ids are prefixed per SVG so two SVGs on one page do not clash. */
function Defs({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0%" stopColor="#ffe7a3" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#f1c862" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#f1c862" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-orn`} cx="35%" cy="30%" r="75%">
        <stop offset="0%" stopColor="#fbe9b5" />
        <stop offset="45%" stopColor="#d6b05a" />
        <stop offset="100%" stopColor="#8f6d24" />
      </radialGradient>
    </defs>
  );
}

function Light({ id, x, y, r, i }: { id: string; x: number; y: number; r: number; i: number }) {
  return (
    <g className={`aw-light aw-light--${i % 4}`}>
      <circle cx={r1(x)} cy={r1(y)} r={r1(r * 4.2)} fill={`url(#${id}-glow)`} />
      <circle cx={r1(x)} cy={r1(y)} r={r} fill="#fff4d1" />
    </g>
  );
}

function Ornament({ id, x, y, r }: { id: string; x: number; y: number; r: number }) {
  return (
    <g>
      <rect x={r1(x - r * 0.28)} y={r1(y - r * 1.32)} width={r1(r * 0.56)} height={r1(r * 0.36)} rx="1" fill="#9c7a2c" />
      <circle cx={r1(x)} cy={r1(y)} r={r} fill={`url(#${id}-orn)`} />
      <ellipse cx={r1(x - r * 0.35)} cy={r1(y - r * 0.38)} rx={r1(r * 0.22)} ry={r1(r * 0.14)} fill="#fff" opacity="0.55" />
    </g>
  );
}

function Star({ id, x, y, s }: { id: string; x: number; y: number; s: number }) {
  const p = (dx: number, dy: number) => `${r1(x + dx)} ${r1(y + dy)}`;
  const k = s * 0.22;
  return (
    <g>
      <circle cx={x} cy={y} r={r1(s * 2.4)} fill={`url(#${id}-glow)`} />
      <path
        d={`M${p(0, -s)} L${p(k, -k)} ${p(s, 0)} ${p(k, k)} ${p(0, s)} ${p(-k, k)} ${p(-s, 0)} ${p(-k, -k)}Z`}
        fill="#d4ad52"
      />
    </g>
  );
}

/* ------------------------------------------------------------------ garland */

const GARLAND_W = 1600;
const SWAGS: [number, number, number][] = [
  [-20, 560, 11],
  [560, 1100, 9],
  [1100, 1620, 11],
];

export function SeasonGarland() {
  const id = 'aw-garland';
  const parts: ReactNode[] = [];
  let n = 0;
  for (const [a, b, sag] of SWAGS) {
    const mid = (a + b) / 2;
    const top = 3;
    const ctrl = top + sag * 2;
    parts.push(
      <path key={`s${a}`} d={`M${a} ${top} Q${mid} ${ctrl} ${b} ${top}`} fill="none" stroke="#b08a3a" strokeWidth="1.2" opacity="0.75" />,
    );
    const count = Math.round((b - a) / 36);
    for (let i = 1; i < count; i++) {
      const t = i / count;
      const x = (1 - t) * (1 - t) * a + 2 * (1 - t) * t * mid + t * t * b;
      const y = (1 - t) * (1 - t) * top + 2 * (1 - t) * t * ctrl + t * t * top;
      parts.push(<Light key={`l${a}-${i}`} id={id} x={x} y={y + 2.5} r={i % 3 === 0 ? 3 : 2.4} i={n++} />);
    }
  }
  return (
    <div className="aw-season aw-garland" aria-hidden="true">
      <svg viewBox={`0 0 ${GARLAND_W} 30`} preserveAspectRatio="xMidYMin slice" focusable="false">
        <Defs id={id} />
        {parts}
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------- trees */

/** One tree drawn as a network: tiers of nodes joined by thin lines. */
function Tree({ id, cx, base, h, w, color, tone, seed }: {
  id: string; cx: number; base: number; h: number; w: number; color: string; tone: string; seed: number;
}) {
  const tiers = 4;
  const top = base - h;
  const nodes: [number, number][][] = [];
  for (let t = 0; t <= tiers; t++) {
    const y = top + h * 0.1 + h * 0.8 * (t / tiers);
    const half = (w / 2) * (t / tiers);
    const row: [number, number][] = [];
    for (let i = 0; i <= t; i++) row.push([t === 0 ? cx : cx - half + (2 * half * i) / t, y]);
    nodes.push(row);
  }
  const edges: ReactNode[] = [];
  for (let t = 0; t < tiers; t++) {
    nodes[t].forEach(([x1, y1], i) => {
      for (const j of [i, i + 1]) {
        const [x2, y2] = nodes[t + 1][j];
        edges.push(<line key={`e${t}-${i}-${j}`} x1={r1(x1)} y1={r1(y1)} x2={r1(x2)} y2={r1(y2)} stroke={color} strokeWidth="1.3" />);
      }
    });
    const row = nodes[t + 1];
    edges.push(
      <line key={`h${t}`} x1={r1(row[0][0])} y1={r1(row[0][1])} x2={r1(row[row.length - 1][0])} y2={r1(row[0][1])} stroke={color} strokeWidth="1" opacity="0.45" />,
    );
  }
  const dots: ReactNode[] = [];
  let k = seed;
  let n = seed;
  nodes.forEach((row, t) =>
    row.forEach(([x, y], i) => {
      if (t === 0) return;
      k = (k * 9301 + 49297) % 233280;
      const r = k / 233280;
      const key = `n${t}-${i}`;
      if (r < 0.3 && t > 1 && t < tiers) dots.push(<Ornament key={key} id={id} x={x} y={y + 6} r={Math.max(3.6, w / 22)} />);
      else if (r < 0.55) dots.push(<Light key={key} id={id} x={x} y={y} r={2} i={n++} />);
      else dots.push(<circle key={key} cx={r1(x)} cy={r1(y)} r="3.2" fill="#fff" stroke={color} strokeWidth="1.6" />);
    }),
  );
  return (
    <g>
      <path d={`M${cx} ${top} L${r1(cx + w / 2 + 9)} ${r1(top + h * 0.95)} L${r1(cx - w / 2 - 9)} ${r1(top + h * 0.95)}Z`} fill={tone} opacity="0.6" />
      {edges}
      <rect x={cx - 3.5} y={r1(top + h * 0.95)} width="7" height={r1(h * 0.06)} rx="1.5" fill="#6b5a3a" opacity="0.8" />
      {dots}
      <Star id={id} x={cx} y={r1(top + h * 0.1)} s={Math.max(6, w / 12)} />
    </g>
  );
}

export function SeasonTrees() {
  const id = 'aw-trees';
  return (
    <svg className="aw-season aw-season-trees" viewBox="0 0 260 150" aria-hidden="true" focusable="false">
      <Defs id={id} />
      <line x1="10" y1="146" x2="250" y2="146" stroke="#cfd6c6" strokeWidth="1" />
      <Tree id={id} cx={66} base={146} h={104} w={66} color="#4a741c" tone="#e8f3d8" seed={7} />
      <Tree id={id} cx={200} base={146} h={88} w={56} color="#8ec63f" tone="#e8f3d8" seed={11} />
      <Tree id={id} cx={132} base={146} h={142} w={94} color="#5e8f22" tone="#dcecc3" seed={3} />
    </svg>
  );
}
