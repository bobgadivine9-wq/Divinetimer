import { SECTIONS } from '../lib/sections';
import MoonDisc from './MoonDisc';

const R1 = 104, R0 = 80, STEP = 360 / 28, GAP = 1.2;
const pt = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
};
const seg = (i: number) => {
  const a0 = i * STEP + GAP / 2, a1 = (i + 1) * STEP - GAP / 2;
  return `M ${pt(R1, a0)} A ${R1} ${R1} 0 0 1 ${pt(R1, a1)} L ${pt(R0, a1)} A ${R0} ${R0} 0 0 0 ${pt(R0, a0)} Z`;
};

export default function Ring({ section, illumination, waxing }: { section: number; illumination: number; waxing: boolean }) {
  return (
    <svg viewBox="-115 -115 230 230" className="mx-auto w-full max-w-sm" role="img"
      aria-label={`Lunation ring: section ${section} of 28, ${SECTIONS[section - 1]}`}>
      {SECTIONS.map((name, i) => (
        <path key={name} d={seg(i)}
          className={i + 1 === section ? 'fill-amber-400' : i + 1 < section ? 'fill-slate-400 dark:fill-slate-600' : 'fill-slate-300 dark:fill-slate-800'}>
          <title>{`${i + 1}. ${name}`}</title>
        </path>
      ))}
      <MoonDisc illumination={illumination} waxing={waxing} />
    </svg>
  );
}
