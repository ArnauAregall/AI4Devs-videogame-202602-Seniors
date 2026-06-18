## 1. Define HUD health bar colour constants

- [x] 1.1 Export HUD_HEALTH_GREEN, HUD_HEALTH_YELLOW, HUD_HEALTH_RED from HudConfig.ts
- [x] 1.2 Export HUD_HEALTH_YELLOW_THRESHOLD and HUD_HEALTH_RED_THRESHOLD from HudConfig.ts as 0.5 and 0.25

## 2. Implement HealthBar component

- [x] 2.1 Create HealthBar class with bg and fill Graphics objects
- [x] 2.2 Implement _redraw() that calculates fraction, fill width, and colour
- [x] 2.3 Implement _colourFor() with three-zone threshold logic using named constants
- [x] 2.4 Expose fraction and fillColour getters for testing

## 3. Wire to GameScene events

- [x] 3.1 Subscribe to PLAYER_HEALTH_CHANGED in HudScene.create()
- [x] 3.2 Call healthBar.update(current, max) on each event
- [x] 3.3 Seed initial health bar state from GameScene.getPlayer() in HudScene.create()

## 4. Write HealthBar tests

- [x] 4.1 Test initial fraction matches constructor arguments
- [x] 4.2 Test green colour above yellow threshold
- [x] 4.3 Test yellow colour between red and yellow thresholds
- [x] 4.4 Test red colour at or below red threshold
- [x] 4.5 Test fraction is 0 and colour is red at zero health
- [x] 4.6 Test fraction clamps to 0 for negative current HP
- [x] 4.7 Test update() changes fraction and colour
- [x] 4.8 Test no redraw when values are unchanged
- [x] 4.9 Test boundary at exact yellow threshold
- [x] 4.10 Test boundary at exact red threshold
- [x] 4.11 Test same-frame update: fraction reflects new value immediately
