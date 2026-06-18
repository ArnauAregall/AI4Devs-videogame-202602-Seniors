## Requirements

### Requirement: Player health bar visible on HUD overlay
The system SHALL render a player health bar on the fixed HUD overlay (HudScene) positioned at (HUD_HEALTH_BAR_X, HUD_HEALTH_BAR_Y) with width HUD_HEALTH_BAR_WIDTH and height HUD_HEALTH_BAR_HEIGHT. The bar fill width SHALL equal `current / max` of the 100 HP maximum.

#### Scenario: Health bar is rendered on startup
- **WHEN** HudScene.create() completes
- **THEN** the health bar is rendered at position (HUD_HEALTH_BAR_X, HUD_HEALTH_BAR_Y) with width HUD_HEALTH_BAR_WIDTH and height HUD_HEALTH_BAR_HEIGHT

#### Scenario: Full health shows full bar
- **WHEN** `current === max`
- **THEN** the bar fill width equals HUD_HEALTH_BAR_WIDTH

#### Scenario: Zero health shows empty bar
- **WHEN** `current === 0`
- **THEN** the bar fill width is 0 (no visible fill)

### Requirement: Same-frame health bar update
The system SHALL update the health bar width and colour within the same render frame when a damage event fires, with no tween or deferred update. The bar SHALL reflect the new health value and colour immediately after `update(current, max)` returns.

#### Scenario: Same-frame update after damage
- **GIVEN** the health bar shows 100/100 HP with green fill
- **WHEN** `healthBar.update(60, 100)` is called
- **THEN** `healthBar.fraction` equals 0.6 and `healthBar.fillColour` equals HUD_HEALTH_YELLOW immediately after the call returns

### Requirement: Health bar colour changes by threshold
The bar colour SHALL change based on named threshold constants defined in `HudConfig.ts`:
- `HUD_HEALTH_GREEN` when `fraction > HUD_HEALTH_YELLOW_THRESHOLD`
- `HUD_HEALTH_YELLOW` when `HUD_HEALTH_RED_THRESHOLD < fraction <= HUD_HEALTH_YELLOW_THRESHOLD`
- `HUD_HEALTH_RED` when `fraction <= HUD_HEALTH_RED_THRESHOLD`

#### Scenario: Green bar above yellow threshold
- **GIVEN** player HP is 60 (fraction 0.6)
- **WHEN** the health bar is rendered
- **THEN** fill colour equals HUD_HEALTH_GREEN

#### Scenario: Yellow bar between red and yellow thresholds
- **GIVEN** player HP is 40 (fraction 0.4)
- **WHEN** the health bar is rendered
- **THEN** fill colour equals HUD_HEALTH_YELLOW

#### Scenario: Red bar at or below red threshold
- **GIVEN** player HP is 25 (fraction 0.25)
- **WHEN** the health bar is rendered
- **THEN** fill colour equals HUD_HEALTH_RED

#### Scenario: Boundary at exact yellow threshold
- **GIVEN** player HP is 50 (fraction 0.5)
- **WHEN** the health bar is rendered
- **THEN** fill colour equals HUD_HEALTH_YELLOW

#### Scenario: Boundary at exact red threshold
- **GIVEN** player HP is 25 (fraction 0.25)
- **WHEN** the health bar is rendered
- **THEN** fill colour equals HUD_HEALTH_RED

### Requirement: Thresholds are designer-tunable named constants
Colour thresholds SHALL be defined as named exported constants (`HUD_HEALTH_YELLOW_THRESHOLD`, `HUD_HEALTH_RED_THRESHOLD`) in `HudConfig.ts`. A designer SHALL be able to change threshold values by editing only `HudConfig.ts` without modifying `HealthBar.ts` or any business logic file.

#### Scenario: Thresholds are exported constants
- **WHEN** HudConfig.ts is read
- **THEN** HUD_HEALTH_YELLOW_THRESHOLD and HUD_HEALTH_RED_THRESHOLD are exported as const values

#### Scenario: Threshold change requires no logic changes
- **WHEN** a designer changes HUD_HEALTH_YELLOW_THRESHOLD from 0.5 to 0.6 in HudConfig.ts
- **THEN** the health bar turns yellow at 60% HP without any changes to HealthBar.ts or other source files
