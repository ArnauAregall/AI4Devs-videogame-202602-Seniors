## Context

`ComboCounter` (`finalfight-AAA/src/hud/ComboCounter.ts`) is a thin wrapper around a single `Phaser.GameObjects.Text`. Its `update(count, windowActive)` method only toggles visibility and sets the text to `"N HIT"`; the font size (`HUD_FONT_SIZE_LARGE`) and fill colour (`#ffff00`) are fixed at construction. `HudScene` calls `update` on every `COMBO_UPDATED` event and relies on `windowActive: false` to hide the counter when a combo expires.

The HUD renders on a 384×224 pixel-art canvas. All HUD styling lives in `HudConfig.ts`, which is the single source of truth — component files must not contain magic numbers. The project targets 60fps, so per-frame work and unbounded tween creation must be avoided.

This change makes the counter's appearance a function of the combo count: font size grows and colour escalates through tiers, with glow/pulse intensifying at higher tiers and smooth animated transitions in both directions.

## Goals / Non-Goals

**Goals:**
- Escalate font size and colour across discrete combo tiers (low / mid / high) driven by the combo count.
- Add subtle glow at the mid tier and a strong pulsing glow at the high tier (20+).
- Animate tier changes smoothly (tweened font size and colour) instead of snapping.
- Smoothly return the counter to its default neutral colour and base size, and remove all glow/pulse, on combo reset / window expiry.
- Keep all thresholds, colours, sizes, and effect parameters in `HudConfig` as designer-tunable constants.

**Non-Goals:**
- No changes to combo *gameplay* logic (`ComboTracker`): damage scaling, hit-stun, and window timing are untouched.
- No new combo event payload fields; the existing `{ count, windowActive }` payload is sufficient.
- No new asset files (spritesheets/fonts); effects use Phaser text styling, shadow/stroke, and tweens.
- No change to combo counter position or the `"N HIT"` text format.

## Decisions

### Tier model: discrete thresholds, count-driven
Resolve a tier from the count using configurable thresholds: low (`HUD_COMBO_MIN_COUNT`..mid-1), mid (mid..high-1), high (≥ high, default 20). Each tier maps to a target font size, fill colour, and glow/pulse profile. A pure `comboTierForCount(count)` helper keeps tier selection testable independent of Phaser.
- *Alternative considered:* a continuous interpolation of size/colour over the raw count. Rejected — the acceptance criteria are written around named tiers and example colours (white → orange/yellow → neon), and discrete tiers are far easier to tune and test deterministically.

### Smooth transitions via Phaser tweens
On a tier change, tween the text's font size and a colour value toward the new tier's targets over a short configurable duration. Colour is tweened by interpolating between the current and target RGB (via `Phaser.Display.Color.Interpolate.ColorWithColor`) and applying the result with `setColor`/`setTint` each tween step, so colour shifts are visibly gradual.
- *Alternative considered:* CSS-style snapping on each update. Rejected — the ticket explicitly requires smooth, animated transitions to convey momentum.

### Glow / pulse via text shadow + looping scale tween
Use the Text object's drop shadow (`setShadow`) tinted to the tier colour to approximate glow, with the shadow blur/strength scaling per tier (none at low, subtle at mid, strong at high). The "pulse" at the high tier is a looping yoyo tween on the text scale (and/or shadow blur) that is created when entering the high tier and stopped when leaving it. Exactly one pulse tween exists at a time; it is destroyed on tier exit and on reset to avoid tween accumulation.
- *Alternative considered:* a separate post-processing bloom pipeline. Rejected as overkill for a single HUD text element on a pixel-art canvas and a 60fps budget risk.

### Reset behaviour
When `update` receives `count < HUD_COMBO_MIN_COUNT` or `windowActive: false`, transition the counter back to default (neutral colour, base font size) and stop/destroy the pulse tween and clear the glow, then hide. The transition-to-default reuses the same tween path so the reset is smooth rather than an instant snap before hiding.

### Configuration surface
Add to `HudConfig`: `HUD_COMBO_TIER_MID_COUNT`, `HUD_COMBO_TIER_HIGH_COUNT`; per-tier font sizes and colours; glow blur/colour per tier; pulse duration/scale; and transition tween duration. Existing `HUD_FONT_SIZE_LARGE` / `#ffff00` usages are superseded by the low-tier defaults.

## Risks / Trade-offs

- [Tween accumulation degrades fps] → Track the single active size/colour tween and single pulse tween on the instance; stop/destroy the previous before starting a new one, and on reset.
- [Rapid tier oscillation near a threshold causes flicker] → Thresholds are integer count boundaries and combos are monotonic within a window, so oscillation is unlikely; transitions are short and a new tween simply retargets the in-flight one.
- [Pixel-art legibility lost to heavy glow/large fonts] → Sizes and glow strengths are designer-tunable in `HudConfig`; defaults chosen to stay within the 384×224 canvas near the combo position.
- [Resetting mid-transition leaves a stale glow/pulse] → Reset path unconditionally stops the pulse tween and clears the shadow before/while transitioning to defaults.

## Open Questions

- Exact neon palette and per-tier pixel sizes are placeholders in `HudConfig` and may be tuned by design after a visual review; the tier *structure* is fixed by this change.
