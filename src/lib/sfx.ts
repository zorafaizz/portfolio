"use client";

/**
 * Procedural Web Audio Micro-SFX Engine for FAIZ.SYS
 * Zero external audio assets; muted by default until explicitly enabled by user.
 */

let audioCtx: AudioContext | null = null;
let sfxEnabled = false;
let noiseBuffer: AudioBuffer | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.45);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

export function isSfxEnabled(): boolean {
  return sfxEnabled;
}

export function setSfxEnabled(enabled: boolean): boolean {
  sfxEnabled = enabled;
  if (enabled) {
    const ctx = getAudioContext();
    if (ctx) {
      playMechanicalTickInternal(ctx, 1320, 0.035);
    }
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("sfx-state-change", { detail: { enabled: sfxEnabled } })
    );
  }
  return sfxEnabled;
}

export function toggleSfx(): boolean {
  return setSfxEnabled(!sfxEnabled);
}

function playMechanicalTickInternal(
  ctx: AudioContext,
  freq = 1120,
  volume = 0.045
): void {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(340, now + 0.028);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.036);
}

export function playMechanicalTick(): void {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playMechanicalTickInternal(ctx);
}

export function playDragonRoar(): void {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Sub-bass resonant cryo-plasma pulse
  const sub = ctx.createOscillator();
  const subGain = ctx.createGain();
  sub.type = "sawtooth";
  sub.frequency.setValueAtTime(145, now);
  sub.frequency.exponentialRampToValueAtTime(52, now + 0.34);

  const subFilter = ctx.createBiquadFilter();
  subFilter.type = "lowpass";
  subFilter.frequency.setValueAtTime(620, now);
  subFilter.frequency.exponentialRampToValueAtTime(160, now + 0.34);

  subGain.gain.setValueAtTime(0.0001, now);
  subGain.gain.linearRampToValueAtTime(0.08, now + 0.02);
  subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

  sub.connect(subFilter);
  subFilter.connect(subGain);
  subGain.connect(ctx.destination);
  sub.start(now);
  sub.stop(now + 0.38);

  // Filtered frost hiss
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = "bandpass";
  noiseFilter.frequency.setValueAtTime(1850, now);
  noiseFilter.frequency.exponentialRampToValueAtTime(520, now + 0.32);
  noiseFilter.Q.value = 2.4;

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.0001, now);
  noiseGain.gain.linearRampToValueAtTime(0.06, now + 0.015);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.35);
}

export function playSpiderZap(): void {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "square";
  osc.frequency.setValueAtTime(1950, now);
  osc.frequency.exponentialRampToValueAtTime(280, now + 0.09);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1400, now);
  filter.Q.value = 3.2;

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.045, now + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}

export function playWordmarkBlast(): void {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(84, now + 0.19);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.075, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.21);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.22);

  // Crisp metallic harmonic ping
  const chime = ctx.createOscillator();
  const chimeGain = ctx.createGain();
  chime.type = "triangle";
  chime.frequency.setValueAtTime(1480, now);
  chime.frequency.exponentialRampToValueAtTime(980, now + 0.12);

  chimeGain.gain.setValueAtTime(0.0001, now);
  chimeGain.gain.linearRampToValueAtTime(0.03, now + 0.005);
  chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

  chime.connect(chimeGain);
  chimeGain.connect(ctx.destination);
  chime.start(now);
  chime.stop(now + 0.14);
}

export function playPaletteChime(open: boolean): void {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const freqs = open ? [660, 990] : [880, 520];
  freqs.forEach((f, idx) => {
    const t0 = now + idx * 0.036;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f, t0);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(0.038, t0 + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.085);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.09);
  });
}
