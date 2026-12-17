"use client";

/**
 * Opt-in Procedural Architectural Soundscape (Web Audio API)
 * Strictly silent until explicit user interaction, per brand & UX specifications.
 */
class DistrictAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (this.enabled) {
      this.disable();
      return false;
    } else {
      this.enable();
      return true;
    }
  }

  public enable(): void {
    if (typeof window === "undefined") return;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);

        // Deep underground architectural sub-drone (55Hz A1 + 82.4Hz E2 fifth)
        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(140, this.ctx.currentTime);
        filter.connect(this.masterGain);

        this.droneOsc1 = this.ctx.createOscillator();
        this.droneOsc1.type = "sine";
        this.droneOsc1.frequency.setValueAtTime(55, this.ctx.currentTime);

        this.droneOsc2 = this.ctx.createOscillator();
        this.droneOsc2.type = "triangle";
        this.droneOsc2.frequency.setValueAtTime(82.41, this.ctx.currentTime);

        const osc2Gain = this.ctx.createGain();
        osc2Gain.gain.setValueAtTime(0.25, this.ctx.currentTime);

        this.droneOsc1.connect(filter);
        this.droneOsc2.connect(osc2Gain);
        osc2Gain.connect(filter);

        this.droneOsc1.start();
        this.droneOsc2.start();
      }

      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }

      if (this.masterGain && this.ctx) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.exponentialRampToValueAtTime(
          0.045,
          this.ctx.currentTime + 0.8
        );
      }
      this.enabled = true;
    } catch {
      this.enabled = false;
    }
  }

  public disable(): void {
    if (!this.ctx || !this.masterGain) {
      this.enabled = false;
      return;
    }
    try {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(
        0.0001,
        this.ctx.currentTime + 0.35
      );
      this.enabled = false;
    } catch {
      this.enabled = false;
    }
  }

  public playHoverTick(): void {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(680, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(
        320,
        this.ctx.currentTime + 0.035
      );
      gain.gain.setValueAtTime(0.018, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        this.ctx.currentTime + 0.035
      );
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.04);
    } catch {
      // Ignore audio edge cases
    }
  }

  public playThresholdSweep(): void {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(420, this.ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(
        90,
        this.ctx.currentTime + 0.65
      );

      osc.frequency.setValueAtTime(110, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(
        48,
        this.ctx.currentTime + 0.65
      );

      gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        this.ctx.currentTime + 0.65
      );

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.7);
    } catch {
      // Ignore audio edge cases
    }
  }
}

export const districtAudio = new DistrictAudioEngine();
