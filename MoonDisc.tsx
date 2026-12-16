export default function MoonDisc({ illumination, waxing, r = 46 }: { illumination: number; waxing: boolean; r?: number }) {
  const k = illumination / 100;
  const rx = Math.abs(1 - 2 * k) * r;
  const outer = waxing ? 1 : 0;
  const inner = waxing ? (k < 0.5 ? 0 : 1) : (k < 0.5 ? 1 : 0);
  const d = `M 0 ${-r} A ${r} ${r} 0 0 ${outer} 0 ${r} A ${rx} ${r} 0 0 ${inner} 0 ${-r} Z`;
  return (
    <g aria-hidden="true">
      <circle r={r} fill="#1e293b" stroke="#475569" strokeWidth="1" />
      <path d={d} fill="#f5f0d8" />
    </g>
  );
}
