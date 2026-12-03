/**
 * 8-bit audio made with the Web Audio API: a light looping chiptune and a
 * retro click. Nothing is created until the first user interaction.
 */

const STEP = 0.14; // seconds per sixteenth note
const LOOKAHEAD = 0.25;

type Note = number | null;
const _ = null;

// Eight bars of sixteen steps, in MIDI notes. C - Am - F - G, twice.
const LEAD: Note[][] = [
  [72, _, 76, _, 79, _, 76, 72, 74, _, 76, _, 72, _, _, _],
  [69, _, 72, _, 76, _, 72, 69, 71, _, 72, _, 69, _, _, _],
  [65, _, 69, _, 72, _, 77, _, 76, _, 72, _, 69, _, 72, _],
  [67, _, 71, _, 74, _, 79, _, 77, _, 74, _, 71, _, 74, 76],
  [76, _, _, 72, _, 76, 79, _, 84, _, 79, _, 76, _, 74, _],
  [72, _, _, 69, _, 72, 76, _, 81, _, 76, _, 72, _, 71, _],
  [69, _, _, 65, _, 69, 72, _, 77, _, 76, _, 74, _, 72, _],
  [71, _, _, 67, _, 71, 74, _, 79, _, 77, _, 74, _, 71, _],
];
const BASS_ROOTS = [48, 45, 41, 43];
const BASS_STEPS: Record<number, number> = { 0: 0, 3: 0, 6: 7, 8: 0, 11: 0, 14: 7 };

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let musicBus: GainNode | null = null;
let noise: AudioBuffer | null = null;
let timer: number | null = null;
let muted = false;
let stepIndex = 0;
let nextTime = 0;

const midiToHz = (note: number) => 440 * 2 ** ((note - 69) / 12);

function ensure(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (ctx) return ctx;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  ctx = new Ctor();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 1;
  master.connect(ctx.destination);
  musicBus = ctx.createGain();
  musicBus.gain.value = 0.55;
  musicBus.connect(master);

  const length = Math.floor(ctx.sampleRate * 0.2);
  noise = ctx.createBuffer(1, length, ctx.sampleRate);
  const channel = noise.getChannelData(0);
  for (let i = 0; i < length; i++) channel[i] = Math.random() * 2 - 1;
  return ctx;
}

function tone(
  dest: AudioNode,
  freq: number,
  start: number,
  duration: number,
  type: OscillatorType,
  volume: number,
  slideTo?: number,
) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (slideTo !== undefined) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(dest);
  osc.start(start);
  osc.stop(start + duration + 0.03);
}

function hat(dest: AudioNode, start: number, volume: number) {
  if (!ctx || !noise) return;
  const source = ctx.createBufferSource();
  source.buffer = noise;
  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 6000;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.05);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  source.start(start);
  source.stop(start + 0.06);
}

function scheduleStep(index: number, time: number) {
  if (!musicBus) return;
  const bar = Math.floor(index / 16) % LEAD.length;
  const step = index % 16;

  const lead = LEAD[bar]?.[step];
  if (lead != null) tone(musicBus, midiToHz(lead), time, STEP * 1.7, "square", 0.045);

  const bassOffset = BASS_STEPS[step];
  if (bassOffset !== undefined) {
    const root = BASS_ROOTS[bar % BASS_ROOTS.length] ?? 48;
    tone(musicBus, midiToHz(root + bassOffset), time, STEP * 2.4, "triangle", 0.16);
  }

  if (step % 4 === 2) hat(musicBus, time, 0.03);
}

function tick() {
  if (!ctx) return;
  if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + 0.05;
  while (nextTime < ctx.currentTime + LOOKAHEAD) {
    scheduleStep(stepIndex, nextTime);
    stepIndex += 1;
    nextTime += STEP;
  }
}

export const sound = {
  /** Call from a user gesture: creates and resumes the audio engine. */
  unlock() {
    const audio = ensure();
    if (audio && audio.state === "suspended") void audio.resume();
  },

  startMusic() {
    const audio = ensure();
    if (!audio || timer !== null) return;
    nextTime = audio.currentTime + 0.08;
    tick();
    timer = window.setInterval(tick, 60);
  },

  stopMusic() {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
  },

  /** Short retro blip for buttons. */
  click() {
    const audio = ensure();
    if (!audio || !master) return;
    if (audio.state === "suspended") void audio.resume();
    const now = audio.currentTime;
    tone(master, 880, now, 0.07, "square", 0.09, 440);
    tone(master, 1320, now + 0.035, 0.06, "square", 0.05);
  },

  setMuted(value: boolean) {
    muted = value;
    if (ctx && master) master.gain.setTargetAtTime(value ? 0 : 1, ctx.currentTime, 0.02);
  },

  /** Pause everything while the tab is hidden. */
  setActive(active: boolean) {
    if (!ctx) return;
    if (active) void ctx.resume();
    else void ctx.suspend();
  },
};
