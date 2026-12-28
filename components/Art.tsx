import type { Art as ArtName } from "@/content/site";
import { Thumb } from "./Thumb";

const gold = "#D7B67D";
const deep = "#22303A";
const bone = "#EAE4D6";
const mist = "#B7C7CC";
const clay = "#B4623F";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const r = (n: number) => Number(n.toFixed(2));

// Each drawing uses a 400 x 400 space and is cropped to the card's shape,
// so the subject stays near the centre.
const drawings: Record<ArtName, { bg: string; draw: () => React.ReactNode }> = {
  sun: {
    bg: gold,
    draw: () => (
      <>
        <defs>
          <linearGradient id="sun-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.2" stopColor={mist} />
            <stop offset="0.6" stopColor="#EBCF98" />
            <stop offset="0.85" stopColor={gold} />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#sun-sky)" />
        <circle className="art-rise" cx="200" cy="215" r="62" fill={clay} />
        {range(9).map((i) => (
          <rect key={i} x="0" y={218 + i * 13} width="400" height={r(1.5 + i * 1.4)} fill={gold} />
        ))}
      </>
    ),
  },
  orbit: {
    bg: deep,
    draw: () => (
      <>
        {range(5).map((i) => (
          <circle key={i} cx="200" cy="200" r={38 + i * 32} fill="none" stroke={bone} strokeOpacity="0.28" />
        ))}
        <circle cx="200" cy="200" r="20" fill={gold} />
        {range(4).map((i) => (
          <g key={i} className="art-spin" style={{ animationDuration: `${18 + i * 11}s` }}>
            <circle
              cx={r(200 + (38 + i * 32) * Math.cos(i * 2.1))}
              cy={r(200 + (38 + i * 32) * Math.sin(i * 2.1))}
              r={4 + i * 1.5}
              fill={i % 2 ? mist : gold}
            />
          </g>
        ))}
      </>
    ),
  },
  bars: {
    bg: bone,
    draw: () => (
      <>
        {[44, 72, 58, 96, 120, 104, 148, 176].map((h, i) => (
          <rect key={i} x={58 + i * 36} y={290 - h} width="28" height={h} fill={i === 7 ? gold : deep} opacity={i === 7 ? 1 : r(0.16 + i * 0.09)} />
        ))}
        <path d="M58 290.5H338" stroke={deep} />
      </>
    ),
  },
  dots: {
    bg: mist,
    draw: () =>
      range(19).flatMap((y) =>
        range(19).map((x) => {
          const d = Math.hypot(x - 9, y - 9);
          return (
            <circle key={`${x}-${y}`} cx={20 + x * 20} cy={20 + y * 20} r={r(1.4 + 6.6 * Math.max(0, Math.cos(d * 0.62)) * Math.exp(-d * 0.1))} fill={d < 2 ? clay : deep} />
          );
        }),
      ),
  },
  tiles: {
    bg: clay,
    draw: () =>
      range(6).flatMap((y) =>
        range(6).map((x) => {
          const k = (x * 5 + y * 3 + x * y) % 4;
          const px = 5 + x * 65;
          const py = 5 + y * 65;
          const fill = [gold, bone, deep, gold][(x + y * 2) % 4];
          return (
            <path key={`${x}-${y}`} d="M0 0H65A65 65 0 0 1 0 65Z" fill={fill} transform={`translate(${px} ${py}) rotate(${k * 90} 32.5 32.5)`} />
          );
        }),
      ),
  },
  waves: {
    bg: deep,
    draw: () =>
      range(17).map((i) => {
        const pts = range(41).map((x) => {
          const y = 120 + i * 10 + Math.sin(x * 0.28 + i * 0.22) * (22 - Math.abs(i - 8) * 1.6);
          return `${x * 10} ${r(y)}`;
        });
        return <path key={i} d={`M${pts.join("L")}`} fill="none" stroke={i === 8 ? bone : gold} strokeWidth={i === 8 ? 2.5 : 1.2} opacity={r(1 - Math.abs(i - 8) * 0.09)} />;
      }),
  },
  curve: {
    bg: bone,
    draw: () => (
      <>
        <path d="M70 270C150 270 130 130 200 130S250 270 330 270" fill="none" stroke={gold} strokeWidth="14" strokeLinecap="round" />
        <path d="M120 130H280" stroke={deep} />
        {[[70, 270], [200, 130], [330, 270]].map(([x, y]) => (
          <rect key={x} x={x - 6} y={y - 6} width="12" height="12" fill="#fff" stroke={deep} strokeWidth="1.5" />
        ))}
        <circle cx="120" cy="130" r="5" fill={deep} />
        <circle cx="280" cy="130" r="5" fill={deep} />
      </>
    ),
  },
  steps: {
    bg: gold,
    draw: () =>
      range(6).map((i) => (
        <rect key={i} x={78 + i * 24} y={108 + i * 17} width="124" height="98" rx="8" fill={[deep, clay, mist, bone, "#F6EFDF", "#fff"][i]} />
      )),
  },
};

export function Art({ name, image, gif, thumb, ratio, alt = "" }: { name: ArtName; image?: string; gif?: string; thumb?: { src: string; poster: string }; ratio: number; alt?: string }) {
  const { bg, draw } = drawings[name];
  return (
    <div className="art" style={{ aspectRatio: ratio, background: image || thumb ? undefined : bg }}>
      {thumb ? (
        <Thumb {...thumb} />
      ) : image ? (
        <picture>
          {gif && <source srcSet={gif} media="(prefers-reduced-motion: no-preference)" />}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={alt} loading="lazy" />
        </picture>
      ) : (
        <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
          {draw()}
        </svg>
      )}
    </div>
  );
}
