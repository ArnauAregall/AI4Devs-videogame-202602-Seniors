/**
 * All HUD layout and style constants — single source of truth.
 * No magic numbers should appear in HUD component files.
 *
 * Designers: you can safely change any value in this file to tune the HUD
 * appearance without modifying component logic. Changes take effect
 * immediately on the next build.
 *
 * @spec hud
 */

// ── Health bar colours (Phaser hex format 0xRRGGBB) ─────────────────────────
export const HUD_HEALTH_GREEN  = 0x22cc44;
export const HUD_HEALTH_YELLOW = 0xffcc00;
export const HUD_HEALTH_RED    = 0xff2222;

/**
 * HP percentage (as a 0–1 fraction) at or below which the health bar turns yellow.
 *
 * Example: 0.5 means the bar turns yellow when the player has 50 % HP or less.
 * Designer-tunable — changing this value here affects all health bar colour
 * behaviour with no other code changes required.
 */
export const HUD_HEALTH_YELLOW_THRESHOLD = 0.5;

/**
 * HP percentage (as a 0–1 fraction) at or below which the health bar turns red.
 *
 * Example: 0.25 means the bar turns red when the player has 25 % HP or less.
 * Designer-tunable — changing this value here affects all health bar colour
 * behaviour with no other code changes required.
 */
export const HUD_HEALTH_RED_THRESHOLD    = 0.25;

// ── Timer ────────────────────────────────────────────────────────────────────
export const HUD_TIMER_WARNING_SECONDS = 30;
export const HUD_TIMER_WARNING_COLOUR  = 0xff2222;
export const HUD_TIMER_COLOUR_NORMAL   = '#ffffff';
export const HUD_TIMER_START_SECONDS   = 180;

// ── Boss bar ─────────────────────────────────────────────────────────────────
export const HUD_BOSS_BAR_Y      = 210;
export const HUD_BOSS_BAR_WIDTH  = 280;
export const HUD_BOSS_BAR_HEIGHT = 7;

// ── Layout positions (px on 384×224 canvas) ──────────────────────────────────
export const HUD_HEALTH_BAR_X      = 8;
export const HUD_HEALTH_BAR_Y      = 8;
export const HUD_HEALTH_BAR_WIDTH  = 100;
export const HUD_HEALTH_BAR_HEIGHT = 7;

export const HUD_SCORE_X = 376;   // right edge
export const HUD_SCORE_Y = 4;

export const HUD_LIVES_X = 8;
export const HUD_LIVES_Y = 18;

export const HUD_TIMER_X = 192;   // centre
export const HUD_TIMER_Y = 4;

export const HUD_COMBO_X = 280;
export const HUD_COMBO_Y = 60;

export const HUD_SPECIAL_X      = 8;
export const HUD_SPECIAL_Y      = 30;
export const HUD_SPECIAL_WIDTH  = 40;
export const HUD_SPECIAL_HEIGHT = 4;

// ── Font ─────────────────────────────────────────────────────────────────────
export const HUD_FONT_FAMILY      = 'Arial Black';
export const HUD_FONT_SIZE_SMALL  = '6px';
export const HUD_FONT_SIZE_NORMAL = '8px';
export const HUD_FONT_SIZE_LARGE  = '12px';

// ── Combo ────────────────────────────────────────────────────────────────────
export const HUD_COMBO_MIN_COUNT = 2;

// ── Combo visual tiers ───────────────────────────────────────────────────────
/**
 * Combo count at or above which the counter enters the **mid** tier (vivid warm
 * colour, larger font, subtle glow). Counts from HUD_COMBO_MIN_COUNT up to this
 * value minus one remain in the **low** tier. Designer-tunable.
 */
export const HUD_COMBO_TIER_MID_COUNT  = 10;
/**
 * Combo count at or above which the counter enters the **high** tier (neon
 * colour, maximum font, strong pulsing glow). Designer-tunable; default 20.
 */
export const HUD_COMBO_TIER_HIGH_COUNT = 20;

/**
 * Per-tier font sizes in pixels. Low is slightly above the default resting
 * size, mid is larger, high is the maximum. Designer-tunable.
 */
export const HUD_COMBO_FONT_SIZE_LOW  = 12;
export const HUD_COMBO_FONT_SIZE_MID  = 16;
export const HUD_COMBO_FONT_SIZE_HIGH = 22;

/**
 * Per-tier fill colours (Phaser hex format 0xRRGGBB). Low is a neutral light
 * yellow, mid a vivid orange, high an electric neon cyan. Designer-tunable.
 */
export const HUD_COMBO_COLOUR_LOW  = 0xffffcc;
export const HUD_COMBO_COLOUR_MID  = 0xff8800;
export const HUD_COMBO_COLOUR_HIGH = 0x00ffe1;

/**
 * Per-tier glow (text drop shadow) parameters. The low tier has no glow; mid
 * carries a subtle glow, high a strong one. Shadow colour defaults to the tier
 * fill colour; blur is the glow strength; the stroke flag thickens the glow at
 * the high tier. Designer-tunable.
 */
export const HUD_COMBO_GLOW_COLOUR_MID  = HUD_COMBO_COLOUR_MID;
export const HUD_COMBO_GLOW_COLOUR_HIGH = HUD_COMBO_COLOUR_HIGH;
export const HUD_COMBO_GLOW_BLUR_MID    = 4;
export const HUD_COMBO_GLOW_BLUR_HIGH   = 8;
export const HUD_COMBO_GLOW_STROKE_MID  = false;
export const HUD_COMBO_GLOW_STROKE_HIGH = true;

/**
 * High-tier pulse: a looping yoyo scale tween. Duration is one half-cycle in
 * milliseconds; scale is the peak multiplier. Designer-tunable.
 */
export const HUD_COMBO_PULSE_DURATION_MS = 300;
export const HUD_COMBO_PULSE_SCALE       = 1.15;

/**
 * Duration in milliseconds of the tweened font-size/colour transition played
 * when the counter changes tier (and on reset to defaults). Designer-tunable.
 */
export const HUD_COMBO_TRANSITION_MS = 200;

// ── Continues / Leaderboard ──────────────────────────────────────────────────
export const HUD_MAX_CONTINUES               = 3;
export const HUD_LEADERBOARD_MAX_ENTRIES     = 10;
export const HUD_LEADERBOARD_NAME_MAX_LENGTH = 10;
export const HUD_LEADERBOARD_STORAGE_KEY     = 'finalfight_leaderboard';

// ── Score per enemy archetype ────────────────────────────────────────────────
export const HUD_SCORE_BRAWLER       = 100;
export const HUD_SCORE_RUSHER        = 150;
export const HUD_SCORE_KNIFE_THROWER = 200;
export const HUD_SCORE_BOSS          = 1000;

// ── Render depth ─────────────────────────────────────────────────────────────
/** All HUD objects render above every game layer at this depth. */
export const HUD_DEPTH = 9999;

// ── Special cooldown colours ─────────────────────────────────────────────────
export const HUD_SPECIAL_COLOUR_READY    = 0x22aaff;
export const HUD_SPECIAL_COLOUR_CHARGING = 0x336688;
