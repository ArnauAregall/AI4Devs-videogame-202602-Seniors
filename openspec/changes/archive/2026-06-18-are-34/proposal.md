## Why

The player health bar is a core HUD element that gives players critical real-time feedback on their survivability. Without a colour-coded health bar with designer-tunable thresholds, players cannot quickly assess their health state at a glance. The current health bar already exists but needs to be ratified as a formal specification change with documented colour thresholds as named constants in HudConfig.ts.

## What Changes

- HealthBar component renders a fixed 100px-wide bar on the HUD overlay showing health as a proportion of max HP (100).
- Colour thresholds: green when HP fraction > 0.5, yellow when HP fraction > 0.25, red when HP fraction ≤ 0.25.
- Named constants `HUD_HEALTH_YELLOW_THRESHOLD`, `HUD_HEALTH_RED_THRESHOLD`, `HUD_HEALTH_GREEN`, `HUD_HEALTH_YELLOW`, `HUD_HEALTH_RED` in HudConfig.ts.
- Synchronous (no-tween) bar width update via `update()` method on `PLAYER_HEALTH_CHANGED` event.

## Capabilities

### Modified Capabilities
- `health-bar`: Player health bar showing current/max HP with colour-code fill at three thresholds; synced to `PLAYER_HEALTH_CHANGED` event; thresholds tunable via HudConfig constants.

## Impact

- `finalfight-AAA/src/hud/HealthBar.ts` — colour logic in `_colourFor()` using named constants
- `finalfight-AAA/src/hud/HudConfig.ts` — threshold and colour constants
- `finalfight-AAA/src/hud/HudScene.ts` — event wiring to `PLAYER_HEALTH_CHANGED`
- `finalfight-AAA/src/__tests__/HealthBar.test.ts` — coverage for all three colour zones, boundary conditions, and same-frame update
