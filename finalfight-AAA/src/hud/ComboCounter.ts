/**
 * Displays "N HIT" combo count with count-driven visual escalation. Visible
 * only when count ≥ HUD_COMBO_MIN_COUNT and the combo window is active.
 *
 * The counter resolves a visual tier (low / mid / high) from the live count and
 * escalates its font size, fill colour, and glow/pulse across tiers, animating
 * tier changes smoothly and resetting to neutral defaults on combo break.
 *
 * @spec hud-combo – Requirement: Combo counter shown at 2+ hits and hidden on expiry
 * @spec hud-combo-visual-tiers – Requirement: Smooth animated transitions between tiers
 */
import Phaser from 'phaser';
import {
  HUD_COMBO_X, HUD_COMBO_Y,
  HUD_FONT_FAMILY,
  HUD_COMBO_MIN_COUNT, HUD_DEPTH,
  HUD_COMBO_PULSE_DURATION_MS, HUD_COMBO_PULSE_SCALE,
  HUD_COMBO_TRANSITION_MS,
} from './HudConfig';
import {
  comboTierForCount, comboTierStyle,
  type ComboTier, type ComboGlow,
} from './ComboTier';
import { lerpColor, colorToHexString } from '../utils/colorLerp';

export class ComboCounter {
  private readonly _text: Phaser.GameObjects.Text;
  private _count        = 0;
  private _windowActive = false;

  /** Tier currently targeted by the appearance (low at rest). */
  private _tier: ComboTier = 'low';
  /** Latest target font size / colour resolved from the tier. */
  private _targetFontSize: number;
  private _targetColour: number;
  /** Animated current font size / colour (transition tween start values). */
  private _currentFontSize: number;
  private _currentColour: number;
  /** Whether a glow is currently applied. */
  private _glowActive = false;

  /** At most one size/colour transition tween and one pulse tween at a time. */
  private _transitionTween: Phaser.Tweens.Tween | null = null;
  private _pulseTween:      Phaser.Tweens.Tween | null = null;

  constructor(private readonly scene: Phaser.Scene) {
    const low = comboTierStyle('low');
    this._targetFontSize  = low.fontSizePx;
    this._targetColour    = low.colour;
    this._currentFontSize = low.fontSizePx;
    this._currentColour   = low.colour;

    this._text = scene.add
      .text(HUD_COMBO_X, HUD_COMBO_Y, '', {
        fontFamily: HUD_FONT_FAMILY,
        fontSize:   `${low.fontSizePx}px`,
        color:      colorToHexString(low.colour),
      })
      .setDepth(HUD_DEPTH)
      .setVisible(false);
  }

  /** @spec hud-combo Update combo state and escalate the appearance by count. */
  update(count: number, windowActive: boolean): void {
    this._count        = count;
    this._windowActive = windowActive;

    const show = count >= HUD_COMBO_MIN_COUNT && windowActive;
    if (!show) {
      // Reset to neutral defaults (clearing glow/pulse) before hiding so no
      // neon styling persists across hide/show cycles. @spec hud-combo
      this._resetToDefault();
      this._text.setVisible(false);
      return;
    }

    this._text.setVisible(true);
    this._text.setText(`${count} HIT`);

    // @spec hud-combo-visual-tiers Resolve tier and react only on a change.
    const tier = comboTierForCount(count);
    if (tier !== this._tier) {
      this._applyTier(tier);
    }
  }

  /** Drive the appearance toward a tier's targets. @spec hud-combo-visual-tiers */
  private _applyTier(tier: ComboTier): void {
    this._tier = tier;
    const style = comboTierStyle(tier);

    this._startTransition(style.fontSizePx, style.colour);
    this._applyGlow(style.glow);
    if (style.pulse) {
      this._startPulse();
    } else {
      this._stopPulse();
    }
  }

  /**
   * Start (replacing any in-flight) a tweened transition of font size and fill
   * colour toward the targets, interpolating colour gradually.
   * @spec hud-combo-visual-tiers – Requirement: Smooth animated transitions
   */
  private _startTransition(targetFontSize: number, targetColour: number): void {
    this._targetFontSize = targetFontSize;
    this._targetColour   = targetColour;
    this._stopTransition();

    const startFontSize = this._currentFontSize;
    const startColour   = this._currentColour;
    const proxy = { t: 0 };

    this._transitionTween = this.scene.tweens.add({
      targets:  proxy,
      t:        1,
      duration: HUD_COMBO_TRANSITION_MS,
      onUpdate: () => {
        this._currentFontSize = startFontSize + (targetFontSize - startFontSize) * proxy.t;
        this._currentColour   = lerpColor(startColour, targetColour, proxy.t);
        this._text.setFontSize(Math.round(this._currentFontSize));
        this._text.setColor(colorToHexString(this._currentColour));
      },
      onComplete: () => {
        this._currentFontSize = targetFontSize;
        this._currentColour   = targetColour;
        this._text.setFontSize(targetFontSize);
        this._text.setColor(colorToHexString(targetColour));
        this._transitionTween = null;
      },
    });
  }

  private _stopTransition(): void {
    if (this._transitionTween) {
      this._transitionTween.stop();
      this._transitionTween.remove();
      this._transitionTween = null;
    }
  }

  /**
   * Apply the per-tier glow as a text drop shadow tinted to the tier colour, or
   * clear it when the tier has no glow. @spec hud-combo-visual-tiers
   */
  private _applyGlow(glow: ComboGlow | null): void {
    if (glow) {
      this._text.setShadow(0, 0, colorToHexString(glow.colour), glow.blur, glow.stroke, true);
      this._glowActive = true;
    } else {
      this._text.setShadow(0, 0, '#000000', 0, false, false);
      this._glowActive = false;
    }
  }

  /** Begin the single looping yoyo pulse tween (no-op if already pulsing). */
  private _startPulse(): void {
    if (this._pulseTween) return;
    this._pulseTween = this.scene.tweens.add({
      targets:  this._text,
      scaleX:   HUD_COMBO_PULSE_SCALE,
      scaleY:   HUD_COMBO_PULSE_SCALE,
      duration: HUD_COMBO_PULSE_DURATION_MS,
      yoyo:     true,
      repeat:   -1,
      ease:     'Sine.easeInOut',
    });
  }

  /** Stop and destroy the pulse tween and restore the resting scale. */
  private _stopPulse(): void {
    if (this._pulseTween) {
      this._pulseTween.stop();
      this._pulseTween.remove();
      this._pulseTween = null;
      this._text.setScale(1);
    }
  }

  /**
   * On combo reset / window expiry: stop the pulse, clear the glow, and
   * transition colour and font size back to the low-tier defaults.
   * @spec hud-combo-visual-tiers – Requirement: Smooth reset to defaults on combo break
   */
  private _resetToDefault(): void {
    this._stopPulse();
    this._applyGlow(null);
    if (this._tier !== 'low') {
      this._tier = 'low';
      const low = comboTierStyle('low');
      this._startTransition(low.fontSizePx, low.colour);
    }
  }

  /** @spec hud-combo Whether the counter is currently shown (for testing). */
  get visible(): boolean { return this._count >= HUD_COMBO_MIN_COUNT && this._windowActive; }

  /** @spec hud-combo Current combo count (for testing). */
  get count(): number { return this._count; }

  /** @spec hud-combo-visual-tiers Currently targeted tier (for testing). */
  get tier(): ComboTier { return this._tier; }

  /** @spec hud-combo-visual-tiers Target font size in px (for testing). */
  get fontSizePx(): number { return this._targetFontSize; }

  /** @spec hud-combo-visual-tiers Target fill colour as 0xRRGGBB (for testing). */
  get colour(): number { return this._targetColour; }

  /** @spec hud-combo-visual-tiers Whether a glow is applied (for testing). */
  get glowActive(): boolean { return this._glowActive; }

  /** @spec hud-combo-visual-tiers Whether the pulse tween is active (for testing). */
  get pulseActive(): boolean { return this._pulseTween !== null; }
}
