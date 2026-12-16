export const SECTIONS = [
  'Die', 'Pluck up', 'Heal', 'Build up', 'Laugh', 'Dance', 'Gather Stones Together',
  'Refrain From Embracing', 'Lose', 'Cast Away', 'Sew', 'Speak', 'Hate', 'Peace',
  'Born', 'Plant', 'Kill', 'Breakdown', 'Weep', 'Mourn', 'Cast Away Stones', 'Embrace',
  'Get', 'Keep', 'Rend', 'Keep Silent', 'Love', 'War',
] as const;

/** progress in [0,1) -> section 1..28 */
export function sectionFor(progress: number): number {
  return Math.min(27, Math.floor(progress * 28)) + 1;
}
