## ADDED Requirements

### Requirement: Player health bar visible on HUD overlay
The system SHALL render a player health bar on the fixed HUD overlay (HudScene) that shows current HP as a proportion of maximum HP (100). The bar SHALL be visible at all times during gameplay.

#### Scenario: Health bar is rendered on startup
- **WHEN** HudScene.create() completes
- **THEN** the health bar is rendered at position (HUD_HEALTH_BAR_X, HUD_HEALTH_BAR_Y) with width HUD_HEALTH_BAR_WIDTH and height HUD_HEALTH_BAR_HEIGHT

#### Scenario: Health bar shows full width at max HP
- **WHEN** player HP equals 100
- **THEN** the fill bar width equals HUD_HEALTH_BAR_WIDTH

#### Scenario: Health bar shows zero width at zero HP
- **WHEN** player HP equals 0
- **THEN** the fill bar width is 0 (no visible fill)

### Requirement: Colour thresholds for health bar
The system SHALL change the health bar fill colour based on the current HP fraction against named threshold constants. The thresholds SHALL be defined as named constants in HudConfig.ts.

| Condition | Colour | Constant |
|---|---|---|
| fraction > HUD_HEALTH_YELLOW_THRESHOLD | Green | HUD_HEALTH_GREEN |
| fraction > HUD_HEALTH_RED_THRESHOLD and ≤ HUD_HEALTH_YELLOW_THRESHOLD | Yellow | HUD_HEALTH_YELLOW |
| fraction ≤ HUD_HEALTH_RED_THRESHOLD | Red | HUD_HEALTH_RED |

#### Scenario: Green bar above yellow threshold
- **GIVEN** player HP is 60 (fraction 0.6)
- **WHEN** the health bar is rendered
- **THEN** fillColour equals HUD_HEALTH_GREEN

#### Scenario: Yellow bar between red and yellow thresholds
- **GIVEN** player HP is 40 (fraction 0.4)
- **WHEN** the health bar is rendered
- **THEN** fillColour equals HUD_HEALTH_YELLOW

#### Scenario: Red bar at or below red threshold
- **GIVEN** player HP is 25 (fraction 0.25)
- **WHEN** the health bar is rendered
- **THEN** fillColour equals HUD_HEALTH_RED

### Requirement: Synchronous health bar update on damage
The system SHALL update the health bar width and colour immediately when a damage event fires, within the same render frame, with no tween or deferred update.

#### Scenario: Same-frame update after damage
- **GIVEN** the health bar shows 100/100 HP with green fill
- **WHEN** `healthBar.update(60, 100)` is called
- **THEN** `healthBar.fraction` equals 0.6 and `healthBar.fillColour` equals HUD_HEALTH_YELLOW immediately after the call returns

### Requirement: Named threshold constants are designer-tunable
The system SHALL define HUD_HEALTH_YELLOW_THRESHOLD and HUD_HEALTH_RED_THRESHOLD as exported named constants in HudConfig.ts. A designer SHALL be able to change these values without modifying HealthBar.ts or any business logic file.

#### Scenario: Thresholds are exported constants
- **WHEN** HudConfig.ts is read
- **THEN** HUD_HEALTH_YELLOW_THRESHOLD and HUD_HEALTH_RED_THRESHOLD are exported as const values

#### Scenario: Threshold change requires no logic changes
- **WHEN** a designer changes HUD_HEALTH_YELLOW_THRESHOLD from 0.5 to 0.6 in HudConfig.ts
- **THEN** the health bar turns yellow at 60% HP without any changes to HealthBar.ts or other source files
