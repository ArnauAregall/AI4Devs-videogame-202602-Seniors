## 1. Verify animation playback

- [x] 1.1 Confirm Idle (`ASSET_KEY_PLAYER_IDLE`) and Walk (`ASSET_KEY_PLAYER_WALK`) animations are registered with `repeat = -1` in `PlayerController` animation setup.
- [x] 1.2 Confirm entering `Idle`/`Walk` plays the animation with the ignore-if-playing flag so looping is not restarted per tick.

## 2. Verify input-driven transitions

- [x] 2.1 Confirm `_processInput` transitions `Idle → Walk` when any directional flag (left/right/up/down, Arrow or WASD) is set and the player is actionable with no active attack.
- [x] 2.2 Confirm `_processInput` transitions `Walk → Idle` on the same tick that all directional flags clear.
- [x] 2.3 Confirm `Idle ↔ Walk` transitions are legal in `PlayerStateMachine`.

## 3. Verify boundary-stop behaviour

- [x] 3.1 Confirm `_applyMovement` transitions `Walk → Idle` when `_baseY` is clamped at `GROUND_TOP`/`GROUND_BOTTOM` and only vertical input is held.
- [x] 3.2 Confirm holding a horizontal key keeps the player in `Walk` at a vertical boundary (diagonal case).

## 4. Tests & validation

- [x] 4.1 Ensure `PlayerIdleWalkAnimation.test.ts` covers all four acceptance criteria (idle loop, walk loop, release→idle, boundary→idle) and add cases for any gaps.
- [x] 4.2 Run `npm run test` and confirm the player animation suite passes.
