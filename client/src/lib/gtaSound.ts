/**
 * Lightweight Web Audio synthesizer for GTA-inspired UI sound effects.
 * Muted by default to respect browser autoplay policies & user preference.
 *
 * CUSTOM AUDIO HOOK:
 * Place your own royalty-free audio files in `public/audio/` and map them here
 * (e.g. `click: '/audio/menu-click.mp3'`). When defined, the player uses the file
 * instead of the synthesized fallback.
 */

import { GTA_TIMING } from '@/data/gtaConfig';

export type GtaSoundId = 'hover' | 'click' | 'cash' | 'missionPassed' | 'wasted' | 'wheel' | 'send';

const CUSTOM_AUDIO_FILES: Partial<Record<GtaSoundId, string>> = {
  // click: '/audio/click.mp3',
  // cash: '/audio/cash-register.mp3',
  // missionPassed: '/audio/mission-passed.mp3',
};

const AUDIO_MASTER_GAIN = 0.16;
const HOVER_FREQ_HZ = 620;
const CLICK_START_HZ = 480;
const CLICK_END_HZ = 760;
const CASH_NOTE_ONE_HZ = 1046;
const CASH_NOTE_TWO_HZ = 1318;
const CASH_NOTE_THREE_HZ = 1568;
const PASSED_CHORD_HZ = [392, 494, 587, 784];
const WASTED_START_HZ = 135;
const WASTED_END_HZ = 52;
const WHEEL_FREQ_HZ = 310;
const SEND_NOTE_ONE_HZ = 740;
const SEND_NOTE_TWO_HZ = 1108;

let audioCtx: AudioContext | null = null;
let soundEnabled = false;

if (typeof window !== 'undefined') {
  try {
    soundEnabled = window.localStorage.getItem(GTA_TIMING.soundStorageKey) === 'true';
  } catch {
    soundEnabled = false;
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const AudioContextCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextCtor) {
    return null;
  }
  if (!audioCtx) {
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  frequency: number,
  durationSec: number,
  startOffsetSec: number,
  type: OscillatorType,
  gainPeak: number,
  slideToHz?: number,
) {
  const start = ctx.currentTime + startOffsetSec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);
  if (slideToHz !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(slideToHz, start + durationSec);
  }
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(gainPeak * AUDIO_MASTER_GAIN, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + durationSec + 0.02);
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(GTA_TIMING.soundStorageKey, String(enabled));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }
  if (enabled) {
    getAudioContext();
  }
}

export function playGtaSound(sound: GtaSoundId): void {
  if (!soundEnabled) {
    return;
  }

  const customUrl = CUSTOM_AUDIO_FILES[sound];
  if (customUrl && typeof Audio !== 'undefined') {
    const audio = new Audio(customUrl);
    audio.volume = AUDIO_MASTER_GAIN * 2;
    audio.play().catch(() => {});
    return;
  }

  const ctx = getAudioContext();
  if (!ctx) {
    return;
  }

  switch (sound) {
    case 'hover':
      playTone(ctx, HOVER_FREQ_HZ, 0.055, 0, 'triangle', 0.35);
      break;
    case 'click':
      playTone(ctx, CLICK_START_HZ, 0.09, 0, 'square', 0.45, CLICK_END_HZ);
      break;
    case 'cash':
      playTone(ctx, CASH_NOTE_ONE_HZ, 0.14, 0, 'triangle', 0.7);
      playTone(ctx, CASH_NOTE_TWO_HZ, 0.16, 0.08, 'triangle', 0.75);
      playTone(ctx, CASH_NOTE_THREE_HZ, 0.28, 0.16, 'sine', 0.8);
      break;
    case 'missionPassed':
      PASSED_CHORD_HZ.forEach((hz, idx) => {
        playTone(ctx, hz, 0.9, idx * 0.09, 'sawtooth', 0.28);
      });
      break;
    case 'wasted':
      playTone(ctx, WASTED_START_HZ, 1.1, 0, 'sawtooth', 0.7, WASTED_END_HZ);
      break;
    case 'wheel':
      playTone(ctx, WHEEL_FREQ_HZ, 0.11, 0, 'sine', 0.4, HOVER_FREQ_HZ);
      break;
    case 'send':
      playTone(ctx, SEND_NOTE_ONE_HZ, 0.12, 0, 'triangle', 0.55);
      playTone(ctx, SEND_NOTE_TWO_HZ, 0.24, 0.1, 'triangle', 0.65);
      break;
  }
}
