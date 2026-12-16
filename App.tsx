import { useEffect, useMemo, useState } from 'react';
import { DateTime } from 'luxon';
import { computeMoon } from './lib/moon';
import Ring from './components/Ring';

const SPEEDS = [
  { label: '1 min/sec', v: 60 },
  { label: '1 hour/sec', v: 3600 },
  { label: '1 day/sec', v: 86400 },
];
const ZONES: string[] = (() => {
  try { return ['UTC', ...(Intl as any).supportedValuesOf('timeZone')]; } catch { return ['UTC']; }
})();
const FMT = "yyyy-MM-dd'T'HH:mm:ss";
const btn = 'rounded-lg border border-slate-400/40 px-3 py-2 text-sm font-medium hover:bg-slate-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400';

function countdown(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 86400)}d ${Math.floor((s % 86400) / 3600)}h ${Math.floor((s % 3600) / 60)}m ${s % 60}s`;
}

export default function App() {
  const [t, setT] = useState(() => Date.now());
  const [zone, setZone] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC');
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(3600);
  const m = useMemo(() => computeMoon(t), [t]);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((x) => x + speed * 100), 100);
    return () => clearInterval(id);
  }, [playing, speed]);

  const local = (ms: number) => DateTime.fromMillis(ms, { zone }).toFormat('ccc d LLL yyyy, HH:mm:ss ZZZZ');
  const jump = (ms: number) => { setPlaying(false); setT(ms); };

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-4 sm:p-8">
      <header className="text-center">
        <h1 className="text-sm uppercase tracking-widest text-slate-500 dark:text-slate-400">28 Moon Times</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Section {m.section} of 28</p>
        <p className="text-5xl font-bold text-amber-500 dark:text-amber-300 sm:text-6xl" aria-live="polite">
          {m.sectionName}
        </p>
      </header>

      <Ring section={m.section} illumination={m.illumination} waxing={m.waxing} />

      <dl className="grid grid-cols-2 gap-3 text-center sm:grid-cols-3" aria-live="off">
        {[
          ['Phase', m.phaseName],
          ['Illumination', `${m.illumination.toFixed(1)}%`],
          ['Direction', m.waxing ? 'Waxing' : 'Waning'],
          ['Moon age', `${m.ageDays.toFixed(2)} days`],
          ['Phase angle', `${m.angle.toFixed(1)}°`],
          ['Next New Moon in', countdown(m.msToNext)],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-slate-500/10 p-3">
            <dt className="text-xs text-slate-500 dark:text-slate-400">{k}</dt>
            <dd className="text-lg font-semibold tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>

      <section className="space-y-4 rounded-2xl bg-slate-500/10 p-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm">Date &amp; time
            <input type="datetime-local" step="1" className="mt-1 w-full rounded-lg border border-slate-400/40 bg-transparent p-2"
              value={DateTime.fromMillis(t, { zone }).toFormat(FMT)}
              onChange={(e) => {
                const d = DateTime.fromFormat(e.target.value, e.target.value.length > 16 ? FMT : "yyyy-MM-dd'T'HH:mm", { zone });
                if (d.isValid) jump(d.toMillis());
              }} />
          </label>
          <label className="text-sm">Time zone
            <select className="mt-1 w-full rounded-lg border border-slate-400/40 bg-transparent p-2 dark:bg-slate-900"
              value={zone} onChange={(e) => setZone(e.target.value)}>
              {!ZONES.includes(zone) && <option>{zone}</option>}
              {ZONES.map((z) => <option key={z}>{z}</option>)}
            </select>
          </label>
        </div>

        <label className="block text-sm">Lunation (New Moon → New Moon)
          <input type="range" min={0} max={10000} className="mt-1 w-full accent-amber-400"
            value={Math.round(m.progress * 10000)}
            aria-valuetext={`Section ${m.section}, ${m.sectionName}`}
            onChange={(e) => setT(m.prev + (Number(e.target.value) / 10000) * (m.next - m.prev))} />
        </label>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {local(m.prev)} → {local(m.next)}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button className={btn} onClick={() => setPlaying((p) => !p)} aria-pressed={playing}>{playing ? '⏸ Pause' : '▶ Play'}</button>
          <select aria-label="Playback speed" className="rounded-lg border border-slate-400/40 bg-transparent p-2 text-sm dark:bg-slate-900"
            value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
            {SPEEDS.map((s) => <option key={s.v} value={s.v}>{s.label}</option>)}
          </select>
          <button className={btn} onClick={() => jump(computeMoon(t - 1000).prev)}>Previous New Moon</button>
          <button className={btn} onClick={() => jump(Date.now())}>Now</button>
          <button className={btn} onClick={() => jump(m.next)}>Next New Moon</button>
        </div>
      </section>
    </main>
  );
}
