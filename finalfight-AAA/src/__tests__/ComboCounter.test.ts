import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('phaser', () => ({
  default: { Scene: class {} },
  Scene:   class {},
}));

interface TweenRecord {
  cfg: Record<string, unknown>;
  removed: boolean;
  stop: ReturnType<typeof vi.fn>;
  remove: ReturnType<typeof vi.fn>;
}

function makeTextMock() {
  const t = {
    _text:     '',
    _visible:  false,
    _fontSize: 0,
    _colour:   '',
    _shadow:   null as null | { color: string; blur: number; stroke: boolean; fill: boolean },
    _scale:    1,
    setText:     vi.fn((v: string)  => { t._text     = v; return t; }),
    setVisible:  vi.fn((v: boolean) => { t._visible  = v; return t; }),
    setDepth:    vi.fn().mockReturnThis(),
    setFontSize: vi.fn((v: number)  => { t._fontSize = v; return t; }),
    setColor:    vi.fn((v: string)  => { t._colour   = v; return t; }),
    setScale:    vi.fn((v: number)  => { t._scale    = v; return t; }),
    setShadow:   vi.fn((_x: number, _y: number, color: string, blur: number, stroke: boolean, fill: boolean) => {
      t._shadow = { color, blur, stroke, fill };
      return t;
    }),
    get text()    { return t._text; },
    get visible() { return t._visible; },
  };
  return t;
}

function makeScene() {
  const textMock = makeTextMock();
  const tweens: TweenRecord[] = [];
  return {
    add: { text: vi.fn(() => textMock) },
    tweens: {
      add: vi.fn((cfg: Record<string, unknown>) => {
        const record: TweenRecord = {
          cfg,
          removed: false,
          stop:   vi.fn(),
          remove: vi.fn(() => { record.removed = true; }),
        };
        tweens.push(record);
        return record;
      }),
    },
    _textMock: textMock,
    _tweens:   tweens,
  };
}

/** Active (not removed) transition tweens — identified by the transition duration. */
function activeTransitionTweens(scene: ReturnType<typeof makeScene>): TweenRecord[] {
  return scene._tweens.filter((t) => !t.removed && t.cfg.duration === HUD_COMBO_TRANSITION_MS);
}

/** Active (not removed) pulse tweens — identified by the looping repeat. */
function activePulseTweens(scene: ReturnType<typeof makeScene>): TweenRecord[] {
  return scene._tweens.filter((t) => !t.removed && t.cfg.repeat === -1);
}

import { ComboCounter } from '../hud/ComboCounter';
import { comboTierForCount } from '../hud/ComboTier';
import {
  HUD_COMBO_MIN_COUNT,
  HUD_COMBO_TIER_MID_COUNT, HUD_COMBO_TIER_HIGH_COUNT,
  HUD_COMBO_FONT_SIZE_LOW, HUD_COMBO_FONT_SIZE_MID, HUD_COMBO_FONT_SIZE_HIGH,
  HUD_COMBO_COLOUR_LOW, HUD_COMBO_COLOUR_MID, HUD_COMBO_COLOUR_HIGH,
  HUD_COMBO_TRANSITION_MS,
} from '../hud/HudConfig';

describe('ComboCounter', () => {
  let scene: ReturnType<typeof makeScene>;

  beforeEach(() => {
    vi.clearAllMocks();
    scene = makeScene();
  });

  // ── Existing visibility behaviour (preserved) ──────────────────────────────
  it('starts hidden', () => {
    const counter = new ComboCounter(scene as never);
    expect(counter.visible).toBe(false);
  });

  it(`is hidden when count is below ${HUD_COMBO_MIN_COUNT}`, () => {
    const counter = new ComboCounter(scene as never);
    counter.update(HUD_COMBO_MIN_COUNT - 1, true);
    expect(counter.visible).toBe(false);
  });

  it(`is visible when count is exactly ${HUD_COMBO_MIN_COUNT} and window active`, () => {
    const counter = new ComboCounter(scene as never);
    counter.update(HUD_COMBO_MIN_COUNT, true);
    expect(counter.visible).toBe(true);
  });

  it('shows "N HIT" text when visible', () => {
    const counter = new ComboCounter(scene as never);
    counter.update(5, true);
    expect(scene._textMock.text).toBe('5 HIT');
  });

  it('is hidden when windowActive is false', () => {
    const counter = new ComboCounter(scene as never);
    counter.update(5, true);
    counter.update(0, false);
    expect(counter.visible).toBe(false);
  });

  it('exposes current count via getter', () => {
    const counter = new ComboCounter(scene as never);
    counter.update(7, true);
    expect(counter.count).toBe(7);
  });

  // ── 5.1 Tier boundaries ────────────────────────────────────────────────────
  describe('comboTierForCount boundaries', () => {
    it('resolves the minimum count to the low tier', () => {
      expect(comboTierForCount(HUD_COMBO_MIN_COUNT)).toBe('low');
    });

    it('resolves just below the mid threshold to the low tier', () => {
      expect(comboTierForCount(HUD_COMBO_TIER_MID_COUNT - 1)).toBe('low');
    });

    it('resolves the mid threshold to the mid tier', () => {
      expect(comboTierForCount(HUD_COMBO_TIER_MID_COUNT)).toBe('mid');
    });

    it('resolves just below the high threshold to the mid tier', () => {
      expect(comboTierForCount(HUD_COMBO_TIER_HIGH_COUNT - 1)).toBe('mid');
    });

    it('resolves the high threshold to the high tier', () => {
      expect(comboTierForCount(HUD_COMBO_TIER_HIGH_COUNT)).toBe('high');
    });
  });

  // ── 5.2 Tier-driven font size and colour ───────────────────────────────────
  describe('tier-driven font size and colour selection', () => {
    it('uses the low-tier base size and neutral colour for a low count', () => {
      const counter = new ComboCounter(scene as never);
      counter.update(3, true);
      expect(counter.tier).toBe('low');
      expect(counter.fontSizePx).toBe(HUD_COMBO_FONT_SIZE_LOW);
      expect(counter.colour).toBe(HUD_COMBO_COLOUR_LOW);
    });

    it('grows and warms to the mid-tier targets for a mid count', () => {
      const counter = new ComboCounter(scene as never);
      counter.update(12, true);
      expect(counter.tier).toBe('mid');
      expect(counter.fontSizePx).toBe(HUD_COMBO_FONT_SIZE_MID);
      expect(counter.fontSizePx).toBeGreaterThan(HUD_COMBO_FONT_SIZE_LOW);
      expect(counter.colour).toBe(HUD_COMBO_COLOUR_MID);
    });

    it('reaches the max size and neon colour for a high count', () => {
      const counter = new ComboCounter(scene as never);
      counter.update(24, true);
      expect(counter.tier).toBe('high');
      expect(counter.fontSizePx).toBe(HUD_COMBO_FONT_SIZE_HIGH);
      expect(counter.colour).toBe(HUD_COMBO_COLOUR_HIGH);
    });

    it('animates the transition rather than snapping on a tier change', () => {
      const counter = new ComboCounter(scene as never);
      counter.update(12, true);
      expect(activeTransitionTweens(scene).length).toBe(1);
      expect(activeTransitionTweens(scene)[0].cfg.duration).toBe(HUD_COMBO_TRANSITION_MS);
    });
  });

  // ── 5.3 Pulse active only at the high tier ─────────────────────────────────
  describe('pulse effect', () => {
    it('has no pulse at the low tier', () => {
      const counter = new ComboCounter(scene as never);
      counter.update(3, true);
      expect(counter.pulseActive).toBe(false);
    });

    it('has no pulse at the mid tier', () => {
      const counter = new ComboCounter(scene as never);
      counter.update(12, true);
      expect(counter.pulseActive).toBe(false);
      expect(counter.glowActive).toBe(true); // mid carries a subtle glow
    });

    it('pulses at the high tier', () => {
      const counter = new ComboCounter(scene as never);
      counter.update(24, true);
      expect(counter.pulseActive).toBe(true);
      expect(counter.glowActive).toBe(true);
    });

    it('stops pulsing when dropping below the high tier', () => {
      const counter = new ComboCounter(scene as never);
      counter.update(24, true);
      counter.update(12, true);
      expect(counter.pulseActive).toBe(false);
    });
  });

  // ── 5.4 Reset and no tween accumulation ────────────────────────────────────
  describe('reset and tween hygiene', () => {
    it('clears glow and pulse and returns to defaults on combo break', () => {
      const counter = new ComboCounter(scene as never);
      counter.update(24, true);   // high tier with neon + pulse
      counter.update(0, false);   // combo break

      expect(counter.visible).toBe(false);
      expect(counter.pulseActive).toBe(false);
      expect(counter.glowActive).toBe(false);
      expect(counter.tier).toBe('low');
      expect(counter.fontSizePx).toBe(HUD_COMBO_FONT_SIZE_LOW);
      expect(counter.colour).toBe(HUD_COMBO_COLOUR_LOW);
    });

    it('clears effects and resets on window expiry at a non-zero count', () => {
      const counter = new ComboCounter(scene as never);
      counter.update(12, true);   // mid tier with glow
      counter.update(8, false);   // window expired

      expect(counter.visible).toBe(false);
      expect(counter.glowActive).toBe(false);
      expect(counter.tier).toBe('low');
      expect(counter.fontSizePx).toBe(HUD_COMBO_FONT_SIZE_LOW);
      expect(counter.colour).toBe(HUD_COMBO_COLOUR_LOW);
    });

    it('keeps at most one transition tween and one pulse tween across rapid updates', () => {
      const counter = new ComboCounter(scene as never);
      const counts = [3, 12, 24, 12, 24, 5, 24, 0];
      for (const c of counts) {
        counter.update(c, c > 0);
        expect(activeTransitionTweens(scene).length).toBeLessThanOrEqual(1);
        expect(activePulseTweens(scene).length).toBeLessThanOrEqual(1);
      }
    });
  });
});
