## ADDED Requirements

### Requirement: Combo tier resolved from count
The combo counter SHALL resolve a visual tier from the current combo count using designer-tunable thresholds: **low** for counts from `HUD_COMBO_MIN_COUNT` up to `HUD_COMBO_TIER_MID_COUNT - 1`, **mid** for counts from `HUD_COMBO_TIER_MID_COUNT` up to `HUD_COMBO_TIER_HIGH_COUNT - 1`, and **high** for counts at or above `HUD_COMBO_TIER_HIGH_COUNT` (default 20). Each tier maps to a target font size, fill colour, and glow/pulse profile.

#### Scenario: Low count resolves to low tier
- **WHEN** the combo count is 3 (between `HUD_COMBO_MIN_COUNT` and `HUD_COMBO_TIER_MID_COUNT - 1`)
- **THEN** the resolved tier is the low tier

#### Scenario: Mid count resolves to mid tier
- **WHEN** the combo count is 12 (between `HUD_COMBO_TIER_MID_COUNT` and `HUD_COMBO_TIER_HIGH_COUNT - 1`)
- **THEN** the resolved tier is the mid tier

#### Scenario: High count resolves to high tier
- **WHEN** the combo count is 20 or above (`>= HUD_COMBO_TIER_HIGH_COUNT`)
- **THEN** the resolved tier is the high tier

### Requirement: Low tier neutral appearance
At the low tier the combo counter SHALL display in a neutral or mildly warm colour (white or light yellow) at the base font size, which SHALL be slightly larger than the HUD default resting font size and SHALL carry no glow or pulse effect.

#### Scenario: Low combo shows neutral colour at base size
- **WHEN** `COMBO_UPDATED` is emitted with `{ count: 3, windowActive: true }`
- **THEN** the counter is shown in the low-tier neutral colour at the low-tier base font size with no glow and no pulse

### Requirement: Mid tier warm appearance with subtle glow
At the mid tier the combo counter SHALL increase its font size beyond the low-tier base size and display in a vivid warm colour (such as orange or bright yellow) accompanied by a subtle glow effect.

#### Scenario: Mid combo grows and warms with subtle glow
- **WHEN** `COMBO_UPDATED` is emitted with `{ count: 12, windowActive: true }`
- **THEN** the counter font size is larger than the low-tier base size, the colour is the mid-tier warm colour, and a subtle glow effect is applied

### Requirement: High tier neon appearance with strong pulsing glow
At the high tier (count at or above `HUD_COMBO_TIER_HIGH_COUNT`, default 20) the combo counter SHALL display at the maximum font size in an intense neon colour (such as electric cyan, neon green, or hot pink) accompanied by a strong pulsing glow effect.

#### Scenario: High combo reaches max size with pulsing neon glow
- **WHEN** `COMBO_UPDATED` is emitted with `{ count: 24, windowActive: true }`
- **THEN** the counter is shown at the maximum (high-tier) font size in the high-tier neon colour with a strong pulsing glow effect active

#### Scenario: Pulse effect is active only at the high tier
- **WHEN** the resolved tier is below high (low or mid)
- **THEN** no pulsing glow effect is active on the counter

### Requirement: Smooth animated transitions between tiers
When the combo counter changes tier, it SHALL animate its font size and fill colour toward the new tier's targets over a configurable duration rather than snapping instantly. At most one font-size/colour transition tween and at most one pulse tween SHALL be active at any time; starting a new transition SHALL stop or retarget the previous one to avoid tween accumulation.

#### Scenario: Tier change animates rather than snaps
- **WHEN** the counter transitions from the low tier to the mid tier on a new combo update
- **THEN** its font size and colour animate toward the mid-tier targets over the configured transition duration

#### Scenario: No tween accumulation across rapid updates
- **WHEN** multiple `COMBO_UPDATED` events arrive in quick succession crossing tier boundaries
- **THEN** at most one size/colour transition tween and at most one pulse tween exist at any time

### Requirement: Smooth reset to defaults on combo break
When the combo resets (count below `HUD_COMBO_MIN_COUNT`) or its window expires (`windowActive: false`), the combo counter SHALL smoothly transition back to its default neutral colour and base font size and SHALL remove all glow and pulse effects, stopping and destroying any active pulse tween, before/as it is hidden.

#### Scenario: Combo break clears neon and pulse and returns to defaults
- **WHEN** `COMBO_UPDATED` is emitted with `{ count: 0, windowActive: false }` while the counter was at the high tier
- **THEN** the glow and pulsing effects are removed, any active pulse tween is stopped, and the counter transitions back toward the default neutral colour and base font size

#### Scenario: Window expiry removes all effects
- **WHEN** `COMBO_UPDATED` is emitted with `{ count: 8, windowActive: false }`
- **THEN** the counter removes its glow/pulse effects and returns to the default neutral colour and base font size

### Requirement: Combo visual styling is designer-tunable
All combo tier thresholds, per-tier font sizes, per-tier colours, glow parameters, pulse parameters, and transition duration SHALL be defined as constants in `HudConfig` with no magic numbers in the `ComboCounter` component logic.

#### Scenario: Tier styling driven by config constants
- **WHEN** a designer changes `HUD_COMBO_TIER_HIGH_COUNT` or a per-tier colour constant in `HudConfig`
- **THEN** the combo counter's tier behaviour reflects the new value with no other code changes
