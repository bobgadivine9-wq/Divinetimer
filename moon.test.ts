import { describe, expect, it } from 'vitest';
import { bracket, computeMoon, MS_DAY } from './moon';
import { sectionFor, SECTIONS } from './sections';

const TOL = 2 * 60_000; // 2 minutes
const nm = (y: number, m: number, d: number, h: number, min: number) => Date.UTC(y, m - 1, d, h, min);

describe('known New Moons (UTC)', () => {
  it('brackets Jan 2024 lunation', () => {
    const { prev, next } = bracket(nm(2024, 1, 20, 0, 0));
    expect(Math.abs(prev - nm(2024, 1, 11, 11, 57))).toBeLessThan(TOL);
    expect(Math.abs(next - nm(2024, 2, 9, 22, 59))).toBeLessThan(TOL);
  });
  it('finds the 2000-01-06 New Moon', () => {
    const { prev } = bracket(nm(2000, 1, 15, 0, 0));
    expect(Math.abs(prev - nm(2000, 1, 6, 18, 14))).toBeLessThan(TOL);
  });
});

describe('section boundaries', () => {
  it('maps progress to sections', () => {
    expect(sectionFor(0)).toBe(1);
    expect(sectionFor(1 / 28 - 1e-9)).toBe(1);
    expect(sectionFor(1 / 28)).toBe(2);
    expect(sectionFor(0.5)).toBe(15);
    expect(sectionFor(27 / 28)).toBe(28);
    expect(sectionFor(0.999999)).toBe(28);
    expect(SECTIONS).toHaveLength(28);
  });
  it('New Moon start = 1 Die, just before next = 28 War, next = 1 again', () => {
    const { prev, next } = bracket(nm(2024, 1, 20, 0, 0));
    const start = computeMoon(prev + 1000);
    expect(start.section).toBe(1);
    expect(start.sectionName).toBe('Die');
    expect(start.illumination).toBeLessThan(1);
    const end = computeMoon(next - 1000);
    expect(end.section).toBe(28);
    expect(end.sectionName).toBe('War');
    const reset = computeMoon(next + 1000);
    expect(reset.section).toBe(1);
  });
  it('transitions at exact 1/28 steps', () => {
    const { prev, next } = bracket(nm(2024, 1, 20, 0, 0));
    const step = (next - prev) / 28;
    expect(computeMoon(prev + step - 5000).section).toBe(1);
    expect(computeMoon(prev + step + 5000).section).toBe(2);
    expect(computeMoon(prev + 14 * step + 5000).section).toBe(15);
  });
  it('full moon is about halfway and waning after', () => {
    const { prev } = bracket(nm(2024, 1, 20, 0, 0));
    const m = computeMoon(prev + 15 * MS_DAY);
    expect(m.waxing).toBe(false);
    expect(m.illumination).toBeGreaterThan(90);
  });
});
