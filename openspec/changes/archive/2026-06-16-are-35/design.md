## Context

The player uses a fixed-timestep state machine. `PlayerController` polls `InputState` once per fixed tick, drives a `PlayerStateMachine` (states include `Idle`, `Walk`, attack states, `Jump`, `Hurt`, etc.), and plays a Phaser animation on each state enter. Movement is applied by direct position deltas (`sprite.x` for horizontal, `_baseY` for ground-plane depth), with `_baseY` clamped to `[GROUND_TOP, GROUND_BOTTOM]`.

The Idle/Walk behaviour was implemented under `2026-06-12-are-35` and is the live capability `player-idle-walk-animation`. This change re-asserts the same acceptance criteria as a verified regression contract; it is intentionally low-risk and primarily verification-focused.

## Goals / Non-Goals

**Goals:**
- Idle loops continuously while in `Idle` (no directional input, no active attack).
- Walk loops continuously while a directional key (Arrow or WASD) is held and state is `Walk`.
- Releasing all directional inputs transitions Walk → Idle on the same tick.
- Reaching `GROUND_TOP`/`GROUND_BOTTOM` with only vertical input held transitions Walk → Idle.

**Non-Goals:**
- New animation assets, attack/jump/hurt state behaviour, or movement-speed tuning.
- Changes to the input mapping or the fixed-timestep loop.

## Decisions

- **Drive animation from state enter, not per-tick.** Idle/Walk animations are started via `sprite.play(key, true)` on state entry with `repeat = -1`; the `true` ignore-if-playing flag prevents per-tick restart/flicker while looping. Alternative (re-issuing `play()` each tick) was rejected — it resets the animation and breaks looping.
- **Transition gating in `_processInput`.** Walk is entered when any directional flag is set and the state is `Idle` and actionable; Idle is restored the moment all directional flags clear. Keeps press/release transitions on the same tick as input polling (deterministic).
- **Boundary stop in `_applyMovement`.** When only vertical input is held and `_baseY` is already clamped (unchanged after applying the delta), force Walk → Idle. Holding any horizontal key keeps Walk, since horizontal movement remains effective even at a vertical boundary.

## Risks / Trade-offs

- [Re-asserting an existing requirement could drift from current code] → Verify against `PlayerIdleWalkAnimation.test.ts` and run the suite; only adjust code if a scenario fails.
- [Boundary-stop edge cases (diagonal input) regress] → Explicit diagonal-into-boundary scenario is covered by a test case.

## Open Questions

- None. Behaviour and acceptance criteria are settled and already implemented.
