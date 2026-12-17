"use client";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = "sine", gainPeak = 0.045, delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const startAt = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startAt);

  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(gainPeak, startAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startAt);
  osc.stop(startAt + duration + 0.02);
}

function vibrate(pattern: number | number[]) {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore on unsupported browsers
    }
  }
}

export function triggerTapFeedback(enabled: boolean) {
  if (!enabled) return;
  vibrate(10);
  playTone(520, 0.08, "sine", 0.025);
}

export function triggerCardSelectFeedback(enabled: boolean) {
  if (!enabled) return;
  vibrate([12, 30, 18]);
  playTone(440, 0.18, "triangle", 0.035, 0);
  playTone(659.25, 0.24, "sine", 0.035, 0.06);
}

export function triggerCardFlipFeedback(enabled: boolean) {
  if (!enabled) return;
  vibrate(16);
  playTone(392, 0.22, "sine", 0.03, 0);
  playTone(587.33, 0.3, "triangle", 0.035, 0.07);
}

export function triggerRevealChime(enabled: boolean) {
  if (!enabled) return;
  vibrate([18, 40, 24]);
  playTone(523.25, 0.32, "sine", 0.03, 0);
  playTone(659.25, 0.36, "sine", 0.03, 0.09);
  playTone(783.99, 0.45, "sine", 0.035, 0.18);
}
