/**
 * Garment chart for the "How to measure" page. The numbered markers follow
 * the order of MEASUREMENTS in lib/measurements.ts.
 */

type Line = { n: number; d: string; badge: [number, number] };

// Dashed measurement lines. Ellipse-like neck uses an SVG arc path.
const LINES: Line[] = [
  { n: 1, d: "M134 62 A26 9 0 1 0 186 62 A26 9 0 1 0 134 62", badge: [160, 96] },
  { n: 2, d: "M70 42 H250 M70 36 V50 M250 36 V50", badge: [160, 42] },
  { n: 3, d: "M97 140 H223", badge: [178, 140] },
  { n: 4, d: "M97 225 H223", badge: [178, 225] },
  { n: 5, d: "M122 60 V328 M116 328 H128", badge: [122, 285] },
  { n: 6, d: "M59 66 L19 226", badge: [26, 140] },
  { n: 7, d: "M231 132 L260 110", badge: [281, 103] },
  { n: 8, d: "M258 226 L285 218", badge: [303, 210] },
  { n: 9, d: "M382 60 H538", badge: [460, 60] },
  { n: 10, d: "M376 128 H546", badge: [460, 128] },
  { n: 11, d: "M371 181 H457", badge: [414, 181] },
  { n: 12, d: "M580 50 V382 M574 50 H586 M574 382 H586", badge: [580, 220] },
  { n: 13, d: "M363 366 L430 370", badge: [396, 346] },
];

export function MeasurementChart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 610 430" className={className} role="img" aria-labelledby="measure-chart-title measure-chart-desc">
      <title id="measure-chart-title">DIXIT measurement chart</title>
      <desc id="measure-chart-desc">
        A top and a pair of trousers, with numbered lines showing where to take each measurement: 1 neck, 2 shoulder, 3 chest,
        4 stomach, 5 top length, 6 sleeve length, 7 around arm, 8 wrist, 9 trouser waist, 10 hips, 11 thigh, 12 trouser length,
        13 trouser bottom.
      </desc>

      {/* Top / kaftan */}
      <path
        d="M135 55 L70 70 L30 230 L58 238 L95 122 L95 330 L225 330 L225 122 L262 238 L290 230 L250 70 L185 55 Q160 82 135 55 Z"
        className="fill-kd-white stroke-kd-black"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M160 70 V160" className="stroke-kd-black/30" strokeWidth="1" />

      {/* Trousers */}
      <path
        d="M380 50 H540 L548 150 L560 380 L490 386 L462 178 H458 L430 386 L360 380 L372 150 Z"
        className="fill-kd-white stroke-kd-black"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M380 68 H540" className="stroke-kd-black/40" strokeWidth="1" />
      <path d="M460 68 V178" className="stroke-kd-black/30" strokeWidth="1" />

      {/* Measurement lines */}
      {LINES.map((l) => (
        <path key={l.n} d={l.d} fill="none" className="stroke-kd-gold-dark" strokeWidth="2" strokeDasharray="5 4" strokeLinecap="round" />
      ))}

      {/* Numbered markers */}
      {LINES.map((l) => (
        <g key={`b${l.n}`} transform={`translate(${l.badge[0]} ${l.badge[1]})`}>
          <circle r="11" className="fill-kd-gold stroke-kd-black" strokeWidth="1" />
          <text textAnchor="middle" dominantBaseline="central" className="fill-kd-black text-[11px] font-semibold">{l.n}</text>
        </g>
      ))}

      <text x="160" y="368" textAnchor="middle" className="fill-kd-gray text-[11px] uppercase tracking-[0.2em]">Top / Kaftan</text>
      <text x="460" y="418" textAnchor="middle" className="fill-kd-gray text-[11px] uppercase tracking-[0.2em]">Trousers</text>
    </svg>
  );
}
