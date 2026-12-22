'use client';

import { useRef, useCallback, useEffect, useSyncExternalStore } from 'react';

export type GameSound =
  | 'correct'     // right answer / level solved
  | 'wrong'       // wrong answer
  | 'gameOver'    // session ends
  | 'tick'        // timer urgent beat (≤5 s)
  | 'keypress'    // digit / key input
  | 'submit'      // confirm / submit action
  | 'move'        // piece moved (Motion)
  | 'levelWin'    // Motion level solved
  | 'skip';       // skip level (Motion)

function getCtx(ref: React.MutableRefObject<AudioContext | null>): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!ref.current) {
      ref.current = new (window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext!)();
    }
    // Navigation can close the context while a browser resume is pending.
    if (ref.current.state === 'suspended') void ref.current.resume().catch(() => {});
    return ref.current;
  } catch {
    return null;
  }
}

function tone(
  ctx: AudioContext,
  freq: number,
  dur: number,
  type: OscillatorType,
  gain: number,
  at: number,
) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.connect(g);
  g.connect(ctx.destination);
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  g.gain.setValueAtTime(gain, at);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.start(at);
  osc.stop(at + dur + 0.02);
}

function sweep(
  ctx: AudioContext,
  f0: number,
  f1: number,
  dur: number,
  gain: number,
  at: number,
) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.connect(g);
  g.connect(ctx.destination);
  osc.type = 'sine';
  osc.frequency.setValueAtTime(f0, at);
  osc.frequency.linearRampToValueAtTime(f1, at + dur);
  g.gain.setValueAtTime(gain, at);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.start(at);
  osc.stop(at + dur + 0.02);
}

function noisePop(ctx: AudioContext, dur: number, gain: number, at: number) {
  const size = Math.ceil(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, size, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < size; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const g = ctx.createGain();
  src.connect(g);
  g.connect(ctx.destination);
  g.gain.setValueAtTime(gain, at);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.start(at);
}

/** Short vibration patterns (ms) so phones get a physical "tap" for each sound. */
const HAPTICS: Partial<Record<GameSound, number | number[]>> = {
  correct: 14,
  wrong: [30, 40, 30],
  gameOver: 70,
  keypress: 6,
  submit: 10,
  move: 8,
  levelWin: [14, 30, 14],
  skip: 10,
};

function buzz(sound: GameSound) {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const pattern = HAPTICS[sound];
  if (pattern !== undefined) navigator.vibrate(pattern);
}

const MUTE_KEY = 'blync-sound-effects';
const MUTE_EVENT = 'blync-sound-effects-change';

export function areSoundsMuted(): boolean {
  try {
    return window.localStorage.getItem(MUTE_KEY) === 'off';
  } catch {
    return false;
  }
}

/** Sound effects on/off, remembered on this device and shared by every game. */
export function useSoundEffectsMuted(): [boolean, (muted: boolean) => void] {
  const muted = useSyncExternalStore(
    (onChange) => {
      window.addEventListener(MUTE_EVENT, onChange);
      return () => window.removeEventListener(MUTE_EVENT, onChange);
    },
    areSoundsMuted,
    () => false,
  );
  const setMuted = useCallback((next: boolean) => {
    try {
      window.localStorage.setItem(MUTE_KEY, next ? 'off' : 'on');
    } catch {
      // Private mode: the choice just does not persist.
    }
    window.dispatchEvent(new Event(MUTE_EVENT));
  }, []);
  return [muted, setMuted];
}

/** Each correct answer in a row sounds a little higher, up to this many steps. */
const MAX_COMBO_STEPS = 7;

export function useGameSounds() {
  const ctxRef = useRef<AudioContext | null>(null);
  const comboRef = useRef(0);

  useEffect(() => {
    return () => {
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  const play = useCallback((sound: GameSound) => {
    buzz(sound);
    const combo = comboRef.current;
    if (sound === 'correct') comboRef.current = Math.min(MAX_COMBO_STEPS, combo + 1);
    else if (sound === 'wrong' || sound === 'gameOver') comboRef.current = 0;
    if (areSoundsMuted()) return;
    const ctx = getCtx(ctxRef);
    if (!ctx) return;
    const t = ctx.currentTime;

    switch (sound) {
      // ── Correct / level solved ──────────────────────────────────────────────
      case 'correct': {
        const lift = 2 ** (combo / 12);
        tone(ctx, 523 * lift, 0.12, 'sine', 0.26, t);        // C5
        tone(ctx, 659 * lift, 0.18, 'sine', 0.26, t + 0.10); // E5
        break;
      }

      // ── Wrong answer ────────────────────────────────────────────────────────
      case 'wrong':
        tone(ctx, 240, 0.20, 'sawtooth', 0.12, t);
        tone(ctx, 185, 0.16, 'sawtooth', 0.08, t + 0.14);
        break;

      // ── Game over / results ─────────────────────────────────────────────────
      case 'gameOver':
        [523, 415, 330, 261].forEach((f, i) => {
          tone(ctx, f, 0.24, 'sine', 0.22, t + i * 0.18);
        });
        break;

      // ── Urgent timer tick ───────────────────────────────────────────────────
      case 'tick':
        tone(ctx, 880, 0.06, 'square', 0.08, t);
        break;

      // ── Digit / key input ───────────────────────────────────────────────────
      case 'keypress':
        noisePop(ctx, 0.04, 0.12, t);
        tone(ctx, 460, 0.08, 'sine', 0.14, t);
        break;

      // ── Submit ──────────────────────────────────────────────────────────────
      case 'submit':
        sweep(ctx, 400, 600, 0.18, 0.18, t);
        break;

      // ── Motion: piece moved ─────────────────────────────────────────────────
      case 'move':
        noisePop(ctx, 0.05, 0.10, t);
        tone(ctx, 320, 0.10, 'sine', 0.12, t);
        break;

      // ── Motion: level solved ────────────────────────────────────────────────
      case 'levelWin':
        [330, 415, 523].forEach((f, i) => {
          tone(ctx, f, 0.20, 'sine', 0.28, t + i * 0.11);
        });
        tone(ctx, 659, 0.40, 'sine', 0.20, t + 0.35);
        break;

      // ── Skip level ──────────────────────────────────────────────────────────
      case 'skip':
        sweep(ctx, 500, 280, 0.15, 0.12, t);
        break;
    }
  }, []);

  return { play };
}
