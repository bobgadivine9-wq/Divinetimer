import { Body, Illumination, MoonPhase, SearchMoonPhase } from 'astronomy-engine';
import { SECTIONS, sectionFor } from './sections';

export const MS_DAY = 86_400_000;

/** First New Moon strictly after `ms` (1 s guard so an exact New Moon starts a new cycle). */
export function newMoonAfter(ms: number): number {
  const t = SearchMoonPhase(0, new Date(ms + 1000), 40);
  if (!t) throw new Error('New Moon search failed');
  return t.date.getTime();
}

/** Lunation bracket [prev, next) containing `ms`. */
export function bracket(ms: number): { prev: number; next: number } {
  const next = newMoonAfter(ms);
  const p = SearchMoonPhase(0, new Date(next - 20 * MS_DAY), -15);
  if (!p) throw new Error('Previous New Moon search failed');
  return { prev: p.date.getTime(), next };
}

const PHASE_NAMES = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous',
  'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];

export interface MoonState {
  angle: number; illumination: number; waxing: boolean; phaseName: string;
  prev: number; next: number; progress: number; ageDays: number; msToNext: number;
  section: number; sectionName: string;
}

export function computeMoon(ms: number): MoonState {
  const date = new Date(ms);
  const angle = MoonPhase(date); // 0 = new, 90 = first quarter, 180 = full, 270 = last quarter
  const illumination = Illumination(Body.Moon, date).phase_fraction * 100;
  const { prev, next } = bracket(ms);
  const progress = Math.min(Math.max((ms - prev) / (next - prev), 0), 1 - 1e-12);
  const section = sectionFor(progress);
  return {
    angle, illumination, waxing: angle < 180,
    phaseName: PHASE_NAMES[Math.floor(((angle + 22.5) % 360) / 45)],
    prev, next, progress,
    ageDays: Math.max(0, (ms - prev) / MS_DAY),
    msToNext: next - ms,
    section, sectionName: SECTIONS[section - 1],
  };
}
