import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import "./game-art.css";

/**
 * One small illustration per game, drawn from the game's own board so the
 * picture tells you what you will do. Server-safe: plain SVG, no client JS.
 *
 * To add a game: give it a hue and a drawing on the 320 x 180 canvas.
 */

const paper = "var(--art-paper)";
const line = "var(--art-line)";
const soft = "var(--art-soft)";
const main = "var(--art-main)";
const ink = "var(--art-ink)";
const onMain = "var(--art-on-main)";

function Tile({ x, y, s = 34, fill = paper, color = ink, label, r = 8, dashed }: {
  x: number; y: number; s?: number; fill?: string; color?: string; label?: string; r?: number; dashed?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} rx={r} fill={fill} stroke={dashed ? main : line} strokeWidth={dashed ? 3 : 1.5} strokeDasharray={dashed ? "6 5" : undefined} />
      {label && <text x={x + s / 2} y={y + s / 2 + 1} fontSize={s * 0.5} fill={color}>{label}</text>}
    </g>
  );
}

function Move({ dx = 0, dy = 0, scale = 1, children }: { dx?: number; dy?: number; scale?: number; children: ReactNode }) {
  return <g className="art-move" style={{ "--art-dx": `${dx}px`, "--art-dy": `${dy}px`, "--art-scale": scale } as CSSProperties}>{children}</g>;
}

/** An n x m board of cells, with some of them filled. */
function Board({ x, y, cols, rows, s, gap = 4, filled = [] }: { x: number; y: number; cols: number; rows: number; s: number; gap?: number; filled?: number[] }) {
  return (
    <>
      {Array.from({ length: cols * rows }, (_, i) => (
        <rect key={i} x={x + (i % cols) * (s + gap)} y={y + Math.floor(i / cols) * (s + gap)} width={s} height={s} rx={s * 0.18} fill={filled.includes(i) ? main : paper} stroke={line} strokeWidth={1.5} />
      ))}
    </>
  );
}

function Wave({ x, y, bars, fill = main }: { x: number; y: number; bars: number[]; fill?: string }) {
  return <>{bars.map((h, i) => <rect key={i} x={x + i * 12} y={y - h / 2} width={7} height={h} rx={3.5} fill={fill} />)}</>;
}

function Bubble({ x, y, w, h, tail = "left", fill = paper, children }: { x: number; y: number; w: number; h: number; tail?: "left" | "right"; fill?: string; children?: ReactNode }) {
  const tx = tail === "left" ? x + 24 : x + w - 24;
  return (
    <g>
      <path d={`M${tx - 10} ${y + h - 2} L${tx} ${y + h + 14} L${tx + 10} ${y + h - 2} Z`} fill={fill} />
      <rect x={x} y={y} width={w} height={h} rx={14} fill={fill} stroke={fill === paper ? line : "none"} strokeWidth={1.5} />
      {children}
    </g>
  );
}

const arrow = (cx: number, cy: number, deg: number, color = ink, k = 1) => (
  <path key={`${cx}-${cy}`} transform={`translate(${cx} ${cy}) rotate(${deg}) scale(${k})`} d="M-8 0 H7 M1 -6 L7 0 L1 6" fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
);

const ART: Record<string, { hue: number; draw: ReactNode }> = {
  "switch-challenge": {
    hue: 258,
    draw: (
      <>
        {["A", "C", "F", "B"].map((l, i) => <Tile key={l} x={82 + i * 41} y={22} label={l} />)}
        <path d="M99 62 C99 96 140 84 140 118 M140 62 C140 90 222 88 222 118 M181 62 V118 M222 62 C222 98 99 84 99 118" fill="none" stroke={soft} strokeWidth={4} strokeLinecap="round" />
        <Move scale={1.12}><rect x={112} y={74} width={98} height={32} rx={16} fill={main} /><text x={161} y={91} fontSize={17} fill={onMain} letterSpacing={3}>4132</text></Move>
        {["B", "A", "F", "C"].map((l, i) => <Tile key={l} x={82 + i * 41} y={124} label={l} />)}
      </>
    ),
  },
  "shape-switch-challenge": {
    hue: 195,
    draw: (
      <>
        <path d="M92 58 H228 L184 88 H136 Z M136 92 H184 L228 122 H92 Z" fill={soft} opacity={0.65} />
        {[20, 126].map((y) => [0, 1, 2, 3].map((i) => <Tile key={`${y}${i}`} x={82 + i * 41} y={y} />))}
        <circle cx={99} cy={37} r={9} fill={main} /><rect x={131} y={28} width={18} height={18} rx={3} fill={ink} /><path d="M181 27 L191 45 H171 Z" fill={main} /><path d="M222 27 V47 M212 37 H232" stroke={ink} strokeWidth={6} strokeLinecap="round" />
        <path d="M99 133 L109 151 H89 Z" fill={main} /><rect x={131} y={134} width={18} height={18} rx={3} fill={ink} /><path d="M181 133 V153 M171 143 H191" stroke={ink} strokeWidth={6} strokeLinecap="round" /><circle cx={222} cy={143} r={9} fill={main} />
        <Move scale={1.15}><rect x={122} y={74} width={76} height={32} rx={10} fill={main} /><text x={160} y={91} fontSize={16} fill={onMain} letterSpacing={2}>3241</text></Move>
      </>
    ),
  },
  "digit-challenge": {
    hue: 65,
    draw: (
      <>
        <Tile x={42} y={42} s={46} label="3" fill={main} color={onMain} />
        <text x={106} y={66} fontSize={24} fill={ink}>×</text>
        <Move dy={-5}><Tile x={124} y={42} s={46} dashed label="?" color={main} /></Move>
        <text x={188} y={66} fontSize={24} fill={ink}>=</text>
        <text x={240} y={66} fontSize={42} fill={ink}>27</text>
        {["7", "8", "9", "4", "5"].map((d, i) => <Tile key={d} x={66 + i * 39} y={116} s={32} label={d} fill={d === "9" ? soft : paper} />)}
      </>
    ),
  },
  "grid-challenge": {
    hue: 300,
    draw: (
      <>
        <rect x={34} y={28} width={136} height={124} rx={14} fill={paper} stroke={line} strokeWidth={1.5} />
        {[[62, 56], [102, 52], [142, 64], [56, 92], [98, 96], [140, 104], [70, 128], [116, 132]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6.5} fill={[1, 5].includes(i) ? main : line} />)}
        <circle cx={102} cy={52} r={13} fill="none" stroke={main} strokeWidth={2.5} opacity={0.5} />
        <path d="M102 52 L140 104 L70 128" fill="none" stroke={main} strokeWidth={2.5} strokeDasharray="4 5" />
        <Move scale={1.6}><circle cx={70} cy={128} r={6.5} fill={main} /></Move>
        <Board x={192} y={52} cols={2} rows={4} s={17} gap={3} filled={[1, 2, 3, 7]} />
        <path d="M237 46 V136" stroke={ink} strokeWidth={2} strokeDasharray="4 4" />
        <Board x={245} y={52} cols={2} rows={4} s={17} gap={3} filled={[0, 2, 3, 6]} />
      </>
    ),
  },
  "motion-challenge": {
    hue: 28,
    draw: (
      <>
        <Board x={94} y={24} cols={4} rows={4} s={30} />
        <rect x={94} y={92} width={64} height={30} rx={7} fill={soft} /><rect x={196} y={24} width={30} height={64} rx={7} fill={ink} />
        <circle cx={211} cy={141} r={12} fill={ink} /><circle cx={211} cy={141} r={7} fill={paper} />
        <Move dx={34}><circle cx={109} cy={141} r={12} fill={main} /></Move>
        {arrow(160, 141, 0, main, 1.1)}
      </>
    ),
  },
  "motion-challenge-advanced": {
    hue: 8,
    draw: (
      <>
        <Board x={92} y={20} cols={5} rows={5} s={25} gap={3} />
        <rect x={92} y={20} width={53} height={25} rx={6} fill={soft} /><rect x={148} y={48} width={25} height={53} rx={6} fill={ink} /><rect x={176} y={76} width={53} height={25} rx={6} fill={soft} /><rect x={204} y={20} width={25} height={53} rx={6} fill={ink} />
        <circle cx={216} cy={144} r={10} fill={ink} /><circle cx={216} cy={144} r={5.5} fill={paper} />
        <Move dy={-28}><circle cx={104} cy={144} r={10.5} fill={main} /></Move>
        <path d="M104 126 V90 H134 V144 H192" fill="none" stroke={main} strokeWidth={3} strokeDasharray="4 6" strokeLinecap="round" />
      </>
    ),
  },
  "deductive-challenge": {
    hue: 160,
    draw: (
      <>
        <Board x={92} y={22} cols={4} rows={4} s={31} />
        {[[0, "c"], [1, "s"], [2, "t"], [3, "p"], [4, "t"], [7, "s"], [8, "s"], [11, "c"], [13, "t"], [14, "c"]].map(([i, k]) => {
          const cx = 92 + (Number(i) % 4) * 35 + 15.5, cy = 22 + Math.floor(Number(i) / 4) * 35 + 15.5;
          if (k === "c") return <circle key={i} cx={cx} cy={cy} r={8} fill={main} />;
          if (k === "s") return <rect key={i} x={cx - 7} y={cy - 7} width={14} height={14} rx={2} fill={ink} />;
          if (k === "t") return <path key={i} d={`M${cx} ${cy - 9} L${cx + 9} ${cy + 7} H${cx - 9} Z`} fill={soft} />;
          return <path key={i} d={`M${cx} ${cy - 8} V${cy + 8} M${cx - 8} ${cy} H${cx + 8}`} stroke={main} strokeWidth={5} strokeLinecap="round" />;
        })}
        <Move scale={1.15}><Tile x={127} y={57} s={31} label="?" dashed color={main} r={6} /></Move>
      </>
    ),
  },
  "inductive-challenge": {
    hue: 335,
    draw: (
      <>
        {[0, 1, 2, 3].map((i) => {
          const x = 30 + i * 67, odd = i === 2;
          const card = (
            <g key={i}>
              <rect x={x} y={56} width={58} height={68} rx={12} fill={odd ? main : paper} stroke={line} strokeWidth={1.5} />
              {[74, 90, 106].map((y, row) => <path key={y} d={odd && row === 1 ? `M${x + 13} ${y} h11 M${x + 34} ${y} h11` : `M${x + 13} ${y} h32`} stroke={odd ? onMain : ink} strokeWidth={5} strokeLinecap="round" />)}
            </g>
          );
          return odd ? <Move key={i} dy={-10}>{card}</Move> : card;
        })}
      </>
    ),
  },
  "bubble-math": {
    hue: 228,
    draw: (
      <>
        <circle cx={88} cy={104} r={40} fill={paper} stroke={line} strokeWidth={1.5} /><text x={88} y={105} fontSize={20} fill={ink}>9 − 5</text>
        <circle cx={246} cy={66} r={36} fill={soft} /><text x={246} y={67} fontSize={18} fill={ink}>7 + 8</text>
        <Move scale={1.08}><circle cx={168} cy={92} r={46} fill={main} /><path d="M140 74 a34 34 0 0 1 18 -14" stroke={onMain} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.6} /><text x={168} y={95} fontSize={23} fill={onMain}>6 × 2</text></Move>
        <circle cx={230} cy={134} r={9} fill={paper} /><circle cx={56} cy={44} r={7} fill={soft} /><circle cx={118} cy={34} r={11} fill={paper} />
      </>
    ),
  },
  "grid-puzzle": {
    hue: 280,
    draw: (
      <>
        <Board x={74} y={36} cols={3} rows={3} s={32} filled={[1, 3, 4]} />
        <path d="M187 28 V152" stroke={ink} strokeWidth={2.5} strokeDasharray="6 6" />
        <Move dx={-3}><Board x={198} y={36} cols={2} rows={3} s={32} filled={[1, 2, 3]} /></Move>
        <circle cx={38} cy={52} r={8} fill={main} /><circle cx={38} cy={90} r={8} fill={line} /><circle cx={38} cy={128} r={8} fill={line} />
      </>
    ),
  },
  "path-finder": {
    hue: 145,
    draw: (
      <>
        <Board x={92} y={22} cols={4} rows={4} s={31} filled={[0, 1, 5, 9, 10, 11]} />
        {[[0, 0], [1, 90], [5, 90], [9, 0], [10, 0], [11, 0]].map(([i, d]) => arrow(92 + (i % 4) * 35 + 15.5, 22 + Math.floor(i / 4) * 35 + 15.5, d, onMain, 0.95))}
        <Move dx={18}><path d="M52 24 L78 37.5 L52 51 L59 37.5 Z" fill={ink} /></Move>
        <path d="M254 88 a14 14 0 1 1 28 0 c0 11 -14 26 -14 26 s-14 -15 -14 -26 Z" fill={ink} /><circle cx={268} cy={88} r={5} fill={paper} />
      </>
    ),
  },
  "key-and-door": {
    hue: 85,
    draw: (
      <>
        <Board x={96} y={22} cols={3} rows={3} s={42} />
        <rect x={198} y={117} width={22} height={33} rx={3} fill={ink} /><circle cx={214} cy={134} r={2.5} fill={paper} />
        <path d="M117 48 V89 H163 V128 H190" fill="none" stroke={soft} strokeWidth={4} strokeDasharray="5 7" strokeLinecap="round" />
        <Move dx={0} dy={6} scale={1.15}><g fill="none" stroke={main} strokeWidth={5} strokeLinecap="round"><circle cx={156} cy={40} r={8} /><path d="M163 45 L177 55 M171 51 L167 57" /></g></Move>
        <circle cx={117} cy={135} r={11} fill={main} />
      </>
    ),
  },
  "recall-challenge": {
    hue: 315,
    draw: (
      <>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = 82 + (i % 3) * 54, y = 34 + Math.floor(i / 3) * 58;
          return i === 4
            ? <Move key={i} scale={1.12}><rect x={x} y={y} width={48} height={52} rx={11} fill={main} /><path d={`M${x + 15} ${y + 27} l7 7 l12 -14`} fill="none" stroke={onMain} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></Move>
            : <g key={i}><rect x={x} y={y} width={48} height={52} rx={11} fill={i === 0 ? soft : paper} stroke={line} strokeWidth={1.5} />{i !== 0 && <text x={x + 24} y={y + 27} fontSize={18} fill={ink} opacity={0.55}>{i + 1}</text>}</g>;
        })}
      </>
    ),
  },
  "read-aloud": {
    hue: 175,
    draw: (
      <>
        <Bubble x={40} y={36} w={150} h={84}><path d="M60 62 h108 M60 80 h88 M60 98 h50" stroke={line} strokeWidth={7} strokeLinecap="round" /><path d="M60 62 h70" stroke={main} strokeWidth={7} strokeLinecap="round" /></Bubble>
        <Move scale={1.1}><rect x={222} y={42} width={34} height={58} rx={17} fill={main} /></Move><path d="M211 82 a28 28 0 0 0 56 0 M239 110 v20 M224 132 h30" fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" />
      </>
    ),
  },
  "listen-and-repeat": {
    hue: 210,
    draw: (
      <>
        <path d="M54 104 v-14 a42 42 0 0 1 84 0 v14" fill="none" stroke={ink} strokeWidth={7} strokeLinecap="round" /><rect x={44} y={96} width={24} height={38} rx={9} fill={main} /><rect x={124} y={96} width={24} height={38} rx={9} fill={main} />
        <Move scale={1.1}><Wave x={176} y={92} bars={[18, 40, 66, 30, 54, 76, 36, 20]} /></Move>
      </>
    ),
  },
  "grammar-round": {
    hue: 100,
    draw: (
      <>
        <rect x={52} y={34} width={216} height={112} rx={16} fill={paper} stroke={line} strokeWidth={1.5} />
        <text x={102} y={72} fontSize={22} fill={ink}>She</text><text x={158} y={72} fontSize={22} fill={ink} opacity={0.45}>go</text><path d="M142 73 h32" stroke={ink} strokeWidth={3.5} strokeLinecap="round" />
        <Move dy={-4}><rect x={184} y={54} width={66} height={36} rx={10} fill={main} /><text x={217} y={73} fontSize={20} fill={onMain}>goes</text></Move>
        <path d="M80 116 h130" stroke={line} strokeWidth={7} strokeLinecap="round" />
      </>
    ),
  },
  "comprehension-round": {
    hue: 240,
    draw: (
      <>
        <rect x={44} y={36} width={100} height={108} rx={14} fill={paper} stroke={line} strokeWidth={1.5} /><Wave x={64} y={66} bars={[14, 28, 36, 20, 12]} /><path d="M62 100 h64 M62 118 h42" stroke={line} strokeWidth={7} strokeLinecap="round" />
        {[0, 1, 2].map((i) => {
          const row = <g key={i}><rect x={162} y={36 + i * 39} width={114} height={30} rx={10} fill={i === 1 ? main : paper} stroke={line} strokeWidth={1.5} /><circle cx={179} cy={51 + i * 39} r={6} fill={i === 1 ? onMain : line} /><path d={`M196 ${51 + i * 39} h${[58, 48, 64][i]}`} stroke={i === 1 ? onMain : line} strokeWidth={6} strokeLinecap="round" /></g>;
          return i === 1 ? <Move key={i} dx={6}>{row}</Move> : row;
        })}
      </>
    ),
  },
  "open-response": {
    hue: 45,
    draw: (
      <>
        <Bubble x={40} y={28} w={128} h={48} />
        <path d="M60 52 h80" stroke={line} strokeWidth={7} strokeLinecap="round" /><text x={152} y={53} fontSize={20} fill={ink}>?</text>
        <Move scale={1.05}><Bubble x={128} y={90} w={152} h={52} tail="right" fill={main}><Wave x={152} y={116} bars={[12, 24, 32, 18, 28, 14, 26, 12]} fill={onMain} /></Bubble></Move>
      </>
    ),
  },
};

const FALLBACK = { hue: 258, draw: <Board x={92} y={22} cols={4} rows={4} s={31} filled={[1, 6, 8, 15]} /> };

export default function GameArt({ slug, className }: { slug: string; className?: string }) {
  const art = ART[slug] ?? FALLBACK;
  return (
    <div aria-hidden="true" className={cn("game-art aspect-video w-full overflow-hidden", className)} style={{ "--art-hue": art.hue } as CSSProperties}>
      <svg viewBox="0 0 320 180" className="size-full" preserveAspectRatio="xMidYMid meet" focusable="false">{art.draw}</svg>
    </div>
  );
}
