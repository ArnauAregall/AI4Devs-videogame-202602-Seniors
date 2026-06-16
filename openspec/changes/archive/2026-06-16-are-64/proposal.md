## Why

The combo hit counter currently renders at a single fixed font size and a static yellow colour regardless of combo depth, so a 2-hit combo looks identical to a 30-hit combo. This flat presentation fails to reward sustained combos and undercuts the high-energy "radical" arcade aesthetic. Escalating visual feedback — growing font size, colour escalation through warm tones into neon, and intensifying glow/pulse — makes high combos feel earned and exciting.

## What Changes

- Drive the `ComboCounter` font size, fill colour, and glow/pulse effects from the live combo count, so the display escalates across tier thresholds as the count climbs.
- Introduce combo visual tiers: low (white / light yellow, base size, no glow), mid (orange / bright yellow, larger size, subtle glow), and high at 20+ (electric neon cyan/green/pink, maximum size, strong pulsing glow).
- Animate transitions between tiers smoothly (tweened font size and colour) rather than snapping, to convey momentum.
- On combo reset / window expiry, smoothly transition the counter back to its default neutral colour and base font size and remove all glow and pulse effects.
- Add designer-tunable constants for tier thresholds, per-tier colours, font sizes, and glow/pulse parameters to `HudConfig` (no magic numbers in component code).

## Capabilities

### New Capabilities
- `hud-combo-visual-tiers`: Count-driven escalation of the combo counter's font size, colour, and glow/pulse effects across low/mid/high tiers, with smooth animated transitions and a smooth reset back to defaults.

### Modified Capabilities
- `hud-combo`: The combo counter's appearance (font size, colour, glow) becomes a function of the combo count and animates on change, extending the existing visibility-only behaviour.

## Impact

- `finalfight-AAA/src/hud/ComboCounter.ts` — Add tier resolution from count, tweened font-size/colour transitions, glow/pulse effect management, and reset-to-default behaviour.
- `finalfight-AAA/src/hud/HudConfig.ts` — Add combo tier thresholds, per-tier colours, font sizes, and glow/pulse parameters as designer-tunable constants.
- `finalfight-AAA/src/__tests__/ComboCounter.test.ts` — Add coverage for tier selection by count, transitions, and reset behaviour.
