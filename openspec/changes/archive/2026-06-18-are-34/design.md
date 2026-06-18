## Context

The game has a health bar component already implemented as part of the HUD subsystem (HealthBar.ts). It renders a fixed 100px-wide bar at position (8, 8) on the HudScene overlay. The bar consists of a dark background rectangle and a colour-filled foreground rectangle. Bar colour is determined by the current HP fraction against two named threshold constants.

## Goals / Non-Goals

**Goals:**
- Health bar always visible on the fixed HUD overlay (HudScene, non-scrolling camera)
- Bar width = `(current / max) * BAR_WIDTH`, calculated every render frame when dirty
- Three colour zones determined by named constants in HudConfig.ts:
  - Green: fraction > HUD_HEALTH_YELLOW_THRESHOLD (0.5)
  - Yellow: fraction > HUD_HEALTH_RED_THRESHOLD (0.25) and ≤ HUD_HEALTH_YELLOW_THRESHOLD
  - Red: fraction ≤ HUD_HEALTH_RED_THRESHOLD (0.25)
- Synchronous update — `update()` recalculates width and colour, redraws via `_redraw()` in the same call frame
- Designers can tune thresholds by editing HudConfig.ts constants only
- Same-frame update verified — fraction reflects new value immediately after `update()` returns

**Non-Goals:**
- Animating/tweening the bar (explicitly avoided per FR-HU-02)
- Adding a boss health bar (separate BossHealthBar component)
- Changing the HUD layout or position constants

## Decisions

1. **Named constants in HudConfig.ts**: Three colour values (HUD_HEALTH_GREEN, HUD_HEALTH_YELLOW, HUD_HEALTH_RED) and two threshold fractions (HUD_HEALTH_YELLOW_THRESHOLD = 0.5, HUD_HEALTH_RED_THRESHOLD = 0.25) are exported from HudConfig.ts. HealthBar.ts imports and uses them directly — no magic numbers.

2. **Strict inequality for colour transitions**: `_colourFor()` uses `>` for green → yellow boundary and `>` for yellow → red boundary. At exactly 0.5 the bar is yellow; at exactly 0.25 the bar is red. This gives a clear visual transition where the "yellow" zone excludes the exact boundary values downward.

3. **Event-driven updates**: HudScene.create() subscribes to `GameEvents.PLAYER_HEALTH_CHANGED` and calls `healthBar.update(current, max)`. The health bar never polls — it reacts to the game event.

4. **No-op guard on unchanged values**: `update()` returns early (no redraw) when `current` and `max` haven't changed. This avoids unnecessary Graphics.clear + fillRect calls on frames where HP is stable.

## Risks / Trade-offs

- [Colour blindness] → The current three-colour scheme (green/yellow/red) may not be distinguishable for all players. A future enhancement could add a pattern overlay or icon indicator.
- [Threshold tuning] → Designers changing thresholds in HudConfig.ts must rebuild. Hot-reloading during `npm run dev` catches changes immediately.
