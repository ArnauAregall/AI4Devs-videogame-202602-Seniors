/**
 * Combo visual tiers — pure, Phaser-independent tier resolution and the
 * tier → style mapping sourced from `HudConfig`.
 *
 * The combo counter escalates across three discrete tiers as the count climbs:
 * low (neutral), mid (warm + subtle glow), and high (neon + pulsing glow).
 *
 * @spec hud-combo-visual-tiers – Requirement: Combo tier resolved from count
 */
import {
  HUD_COMBO_TIER_MID_COUNT, HUD_COMBO_TIER_HIGH_COUNT,
  HUD_COMBO_FONT_SIZE_LOW, HUD_COMBO_FONT_SIZE_MID, HUD_COMBO_FONT_SIZE_HIGH,
  HUD_COMBO_COLOUR_LOW, HUD_COMBO_COLOUR_MID, HUD_COMBO_COLOUR_HIGH,
  HUD_COMBO_GLOW_COLOUR_MID, HUD_COMBO_GLOW_COLOUR_HIGH,
  HUD_COMBO_GLOW_BLUR_MID, HUD_COMBO_GLOW_BLUR_HIGH,
  HUD_COMBO_GLOW_STROKE_MID, HUD_COMBO_GLOW_STROKE_HIGH,
} from './HudConfig';

/** The three discrete combo visual tiers. */
export type ComboTier = 'low' | 'mid' | 'high';

/** Glow (text drop shadow) profile for a tier. */
export interface ComboGlow {
  /** Shadow colour as 0xRRGGBB. */
  readonly colour: number;
  /** Shadow blur radius (glow strength). */
  readonly blur: number;
  /** Whether the glow thickens the stroke for a stronger effect. */
  readonly stroke: boolean;
}

/** Target appearance for a tier — driven entirely by `HudConfig` constants. */
export interface ComboTierStyle {
  /** Target font size in pixels. */
  readonly fontSizePx: number;
  /** Target fill colour as 0xRRGGBB. */
  readonly colour: number;
  /** Glow profile, or `null` for no glow. */
  readonly glow: ComboGlow | null;
  /** Whether the pulsing scale effect is active at this tier. */
  readonly pulse: boolean;
}

/**
 * Resolve the visual tier for a combo count using the configured thresholds.
 *
 * Counts below `HUD_COMBO_TIER_MID_COUNT` are low, counts up to
 * `HUD_COMBO_TIER_HIGH_COUNT - 1` are mid, and counts at or above
 * `HUD_COMBO_TIER_HIGH_COUNT` are high.
 *
 * @spec hud-combo-visual-tiers – Requirement: Combo tier resolved from count
 */
export function comboTierForCount(count: number): ComboTier {
  if (count >= HUD_COMBO_TIER_HIGH_COUNT) return 'high';
  if (count >= HUD_COMBO_TIER_MID_COUNT) return 'mid';
  return 'low';
}

/**
 * Map a tier to its target style (font size, colour, glow, pulse), sourced from
 * `HudConfig` constants so there are no magic numbers in component logic.
 *
 * @spec hud-combo-visual-tiers – Requirement: Combo visual styling is designer-tunable
 */
export function comboTierStyle(tier: ComboTier): ComboTierStyle {
  switch (tier) {
    case 'high':
      return {
        fontSizePx: HUD_COMBO_FONT_SIZE_HIGH,
        colour:     HUD_COMBO_COLOUR_HIGH,
        glow: {
          colour: HUD_COMBO_GLOW_COLOUR_HIGH,
          blur:   HUD_COMBO_GLOW_BLUR_HIGH,
          stroke: HUD_COMBO_GLOW_STROKE_HIGH,
        },
        pulse: true,
      };
    case 'mid':
      return {
        fontSizePx: HUD_COMBO_FONT_SIZE_MID,
        colour:     HUD_COMBO_COLOUR_MID,
        glow: {
          colour: HUD_COMBO_GLOW_COLOUR_MID,
          blur:   HUD_COMBO_GLOW_BLUR_MID,
          stroke: HUD_COMBO_GLOW_STROKE_MID,
        },
        pulse: false,
      };
    case 'low':
    default:
      return {
        fontSizePx: HUD_COMBO_FONT_SIZE_LOW,
        colour:     HUD_COMBO_COLOUR_LOW,
        glow:       null,
        pulse:      false,
      };
  }
}
