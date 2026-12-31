import { create } from "zustand";

import { useSound } from "@/lib/saved-switch";

/**
 * Tout le son passe par un seul AudioContext : les navigateurs, surtout sur iPhone, ne
 * laissent jouer que ce qui a été débloqué par un clic ou un toucher.
 */
type Output = {
  context: AudioContext;
  master: GainNode;
  music: GainNode;
  analyser: AnalyserNode;
};

/** Faux tant que le navigateur attend un clic. */
export const useIsAudible = create<{ isAudible: boolean }>()(() => ({
  isAudible: false,
}));

let output: Output | null = null;
let playing: AudioBufferSourceNode | null = null;
let isMusicHeld = false;
/** Le dernier extrait demandé. */
let loaded: { url: string; buffer: Promise<AudioBuffer> } | null = null;

function open(): Output {
  if (output) return output;
  const context = new AudioContext();
  const master: GainNode = context.createGain();
  const music: GainNode = context.createGain();
  const analyser: AnalyserNode = context.createAnalyser();
  analyser.fftSize = 512;
  analyser.smoothingTimeConstant = 0.75;
  master.gain.value = useSound.getState().isMuted ? 0 : 1;
  music.connect(analyser).connect(master).connect(context.destination);
  useSound.subscribe(({ isMuted }): void => {
    master.gain.setTargetAtTime(isMuted ? 0 : 1, context.currentTime, 0.02);
  });
  context.onstatechange = (): void => {
    useIsAudible.setState({ isAudible: context.state === "running" });
  };
  output = { context, master, music, analyser };
  return output;
}

/** À appeler pendant un clic. */
export function unlockSound(): void {
  const { context } = open();
  if (context.state !== "running") void context.resume();
}

/** Débloque le son au premier clic, où qu'il soit. Renvoie de quoi arrêter. */
export function unlockOnTouch(): () => void {
  const controller = new AbortController();
  for (const event of ["pointerup", "keydown"]) {
    addEventListener(event, unlockSound, { signal: controller.signal });
  }
  return (): void => controller.abort();
}

// --- Extraits

export function loadMusic(url: string): Promise<AudioBuffer> {
  if (loaded?.url === url) return loaded.buffer;
  const buffer: Promise<AudioBuffer> = fetch(url)
    .then((response) => response.arrayBuffer())
    .then((bytes) => open().context.decodeAudioData(bytes));
  loaded = { url, buffer };
  return buffer;
}

export function stopMusic(): void {
  if (!playing || !output) return;
  const old = playing;
  const { context, music } = output;
  playing = null;
  music.gain.setTargetAtTime(0, context.currentTime, 0.12);
  old.stop(context.currentTime + 0.6);
}

/** `elapsed` : les secondes déjà passées, pour qui arrive en cours de route. */
export async function playMusic(url: string, elapsed: number): Promise<void> {
  const asked = performance.now();
  const buffer = await loadMusic(url);
  // Une autre manche a commencé entre-temps.
  if (loaded?.url !== url) return;
  const { context, music } = open();
  playing?.stop();
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.playbackRate.value = isMusicHeld ? 0 : 1;
  source.connect(music);
  music.gain.cancelScheduledValues(context.currentTime);
  music.gain.setValueAtTime(0.9, context.currentTime);
  const offset = elapsed + (performance.now() - asked) / 1000;
  source.start(0, offset % buffer.duration);
  playing = source;
}

/** Pour la pause : la musique reprend là où elle était. */
export function holdSound(isHeld: boolean): void {
  if (!output) return;
  if (isHeld) void output.context.suspend();
  else if (output.context.state === "suspended") void output.context.resume();
}

/** Pour le buzzer : seule la musique attend, les bruitages continuent. */
export function holdMusic(isHeld: boolean): void {
  isMusicHeld = isHeld;
  if (!playing || !output) return;
  playing.playbackRate.setValueAtTime(
    isHeld ? 0 : 1,
    output.context.currentTime,
  );
}

/** Remplit `levels` (0 à 255) avec ce qu'on entend. Faux quand rien ne joue. */
export function readLevels(levels: Uint8Array<ArrayBuffer>): boolean {
  if (!output || !playing || isMusicHeld) return false;
  output.analyser.getByteFrequencyData(levels);
  return true;
}

// --- Bruitages, en ondes carrées comme une vieille console

type Note = readonly [frequency: number, at: number, length: number];

function beep(notes: readonly Note[], volume = 0.08): void {
  if (output?.context.state !== "running") return;
  const { context, master } = output;
  for (const [frequency, at, length] of notes) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime + at;
    oscillator.type = "square";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    oscillator.connect(gain).connect(master);
    oscillator.start(start);
    oscillator.stop(start + length);
  }
}

const notes = (
  frequencies: readonly number[],
  step: number,
  length: number,
): Note[] =>
  frequencies.map((frequency, index): Note => [
    frequency,
    index * step,
    length,
  ]);

export const sounds = {
  join: (): void => beep(notes([523, 784], 0.07, 0.12)),
  answer: (): void => beep([[880, 0, 0.06]], 0.05),
  buzz: (): void =>
    beep(
      [
        [220, 0, 0.35],
        [233, 0, 0.35],
      ],
      0.1,
    ),
  intro: (): void => beep(notes([262, 330, 392, 523], 0.09, 0.16)),
  tick: (): void => beep([[1047, 0, 0.05]], 0.05),
  reveal: (): void => beep(notes([523, 659, 784, 1047], 0.06, 0.22)),
  right: (): void => beep(notes([659, 988], 0.08, 0.2)),
  wrong: (): void => beep(notes([196, 147], 0.14, 0.25)),
  podium: (): void =>
    beep(notes([523, 523, 523, 698, 880, 784, 880, 1047], 0.13, 0.28)),
} as const;
