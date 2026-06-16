## Why

The player character is the central visual element of the game. When standing still or moving on the walkable ground plane, the sprite must play the correct looping animation — Idle when no directional input is held and no attack is active, Walk when a directional input is held. These two base states are the foundation every other player animation and state transition is built on, so they must loop cleanly and transition immediately.

> **Note:** This behaviour was previously delivered under change `2026-06-12-are-35` and is captured in the live capability spec `player-idle-walk-animation`. This change re-asserts ARE-35's acceptance criteria as a regression contract and verifies the existing implementation still satisfies them.

## What Changes

- Confirm `PlayerController` plays the Idle animation (`ASSET_KEY_PLAYER_IDLE`) on a continuous loop whenever the player state is `Idle` (no directional input, no active attack).
- Confirm `PlayerController` plays the Walk animation (`ASSET_KEY_PLAYER_WALK`) on a continuous loop for as long as any directional key (Arrow or WASD) is held and the state remains `Walk`.
- Confirm releasing all directional inputs immediately transitions Walk → Idle on the same fixed-update tick.
- Confirm reaching the top (`GROUND_TOP`) or bottom (`GROUND_BOTTOM`) walkable boundary with only vertical input held transitions Walk → Idle, since no effective movement occurs.

## Capabilities

### New Capabilities

<!-- none -->

### Modified Capabilities

- `player-idle-walk-animation`: Re-asserts the Idle/Walk looping, immediate input-driven transitions, and boundary-stop behaviour. No requirement text changes — the change verifies the existing contract is met.

## Impact

- `finalfight-AAA/src/player/PlayerController.ts` — Idle/Walk animation playback and Walk↔Idle transition logic (`_processInput`, `_applyMovement`, state enter hooks).
- `finalfight-AAA/src/player/PlayerStateMachine.ts` — legal `Idle`↔`Walk` transitions.
- `finalfight-AAA/src/__tests__/PlayerIdleWalkAnimation.test.ts` — regression coverage for all four acceptance criteria.
