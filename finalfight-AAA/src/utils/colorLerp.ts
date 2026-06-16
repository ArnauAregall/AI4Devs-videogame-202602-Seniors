/**
 * Pure colour helpers for HUD tweens — no Phaser dependency.
 *
 * Colours are 24-bit integers in Phaser's 0xRRGGBB convention.
 */

/** Clamp a value to the unit interval [0, 1]. */
export function clampUnit(t: number): number {
  if (t < 0) return 0;
  if (t > 1) return 1;
  return t;
}

/**
 * Linearly interpolate between two 0xRRGGBB colours.
 *
 * @param from - Start colour (t = 0).
 * @param to   - End colour (t = 1).
 * @param t    - Progress, clamped to [0, 1].
 * @returns The interpolated colour as a 0xRRGGBB integer.
 */
export function lerpColor(from: number, to: number, t: number): number {
  const k = clampUnit(t);
  const fr = (from >> 16) & 0xff;
  const fg = (from >> 8) & 0xff;
  const fb = from & 0xff;
  const tr = (to >> 16) & 0xff;
  const tg = (to >> 8) & 0xff;
  const tb = to & 0xff;
  const r = Math.round(fr + (tr - fr) * k);
  const g = Math.round(fg + (tg - fg) * k);
  const b = Math.round(fb + (tb - fb) * k);
  return (r << 16) | (g << 8) | b;
}

/** Convert a 0xRRGGBB colour to a `#rrggbb` CSS string. */
export function colorToHexString(color: number): string {
  return `#${(color & 0xffffff).toString(16).padStart(6, '0')}`;
}
