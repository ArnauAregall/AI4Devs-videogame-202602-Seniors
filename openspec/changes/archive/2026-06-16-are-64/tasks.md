## 1. Configuration constants

- [x] 1.1 Add combo tier threshold constants to `HudConfig.ts`: `HUD_COMBO_TIER_MID_COUNT` and `HUD_COMBO_TIER_HIGH_COUNT` (default 20).
- [x] 1.2 Add per-tier font size constants (low base size slightly above default resting, mid larger, high maximum) to `HudConfig.ts`.
- [x] 1.3 Add per-tier fill colour constants to `HudConfig.ts`: low (white / light yellow), mid (orange / bright yellow), high (neon cyan / green / pink).
- [x] 1.4 Add glow constants (per-tier shadow colour/blur/strength; none at low, subtle at mid, strong at high) and pulse constants (duration, scale amplitude) to `HudConfig.ts`.
- [x] 1.5 Add the transition tween duration constant for animated size/colour changes to `HudConfig.ts`.

## 2. Tier resolution

- [x] 2.1 Implement a pure `comboTierForCount(count)` helper that maps a count to `'low' | 'mid' | 'high'` using the config thresholds.
- [x] 2.2 Define a tier → style mapping (target font size, colour, glow profile, pulse on/off) sourced from `HudConfig` constants.

## 3. ComboCounter visual escalation

- [x] 3.1 In `ComboCounter`, resolve the tier on each `update(count, windowActive)` and detect tier changes.
- [x] 3.2 On a tier change, start (or retarget) a single tweened transition of font size and fill colour toward the new tier targets, interpolating colour gradually.
- [x] 3.3 Apply the per-tier glow via the text drop shadow tinted to the tier colour (none at low, subtle at mid, strong at high).
- [x] 3.4 Manage a single looping yoyo pulse tween: create it when entering the high tier, stop and destroy it when leaving the high tier; ensure at most one pulse tween and one size/colour tween exist at any time.

## 4. Reset behaviour

- [x] 4.1 When `count < HUD_COMBO_MIN_COUNT` or `windowActive` is false, stop/destroy the pulse tween, clear the glow, and transition colour and font size back to the low-tier defaults before hiding.
- [x] 4.2 Preserve existing visibility behaviour (visible only at `count >= HUD_COMBO_MIN_COUNT` and `windowActive`) and the `"N HIT"` text format.

## 5. Tests

- [x] 5.1 Add tests for `comboTierForCount` boundaries (`HUD_COMBO_MIN_COUNT`, mid threshold, high threshold).
- [x] 5.2 Add tests asserting tier-driven font size and colour selection for low/mid/high counts.
- [x] 5.3 Add tests asserting the pulse effect is active only at the high tier and absent at low/mid.
- [x] 5.4 Add tests asserting reset/window-expiry clears glow and pulse and returns to default colour and base size, and that no tween accumulation occurs across rapid updates.
- [x] 5.5 Run the existing `ComboCounter` test suite and confirm prior visibility scenarios still pass.

## 6. Verification

- [x] 6.1 Run `npm run test` (Vitest) and the type checker; confirm all tests and TypeScript strict checks pass.
- [x] 6.2 Confirm no magic numbers were introduced in `ComboCounter.ts` (all tunables live in `HudConfig.ts`).
