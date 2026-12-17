/**
 * Sonidos del juego, sintetizados con Web Audio: no hay archivos de audio.
 * Por defecto está en silencio; solo suena si la persona activa el sonido
 * (los navegadores bloquean el audio hasta que hay un gesto del usuario).
 */
type Wave = OscillatorType;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let on = false;

function ensure(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.22;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function soundSupported() {
  return typeof window !== "undefined" && Boolean(window.AudioContext ?? (window as unknown as { webkitAudioContext?: unknown }).webkitAudioContext);
}

export function isSoundOn() {
  return on;
}

export function setSound(value: boolean) {
  on = value;
  if (value) {
    ensure();
    play("on");
  }
}

/** Una nota corta. `delay` en segundos desde ahora. */
function tone(freq: number, dur: number, type: Wave = "square", vol = 0.5, delay = 0, slideTo?: number) {
  const c = ensure();
  if (!c || !master) return;
  const t0 = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

/** Un golpe de ruido (pasos, martillo, puerta). */
function noise(dur: number, vol = 0.4, delay = 0, freq = 1200) {
  const c = ensure();
  if (!c || !master) return;
  const t0 = c.currentTime + delay;
  const len = Math.max(1, Math.floor(c.sampleRate * dur));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.value = freq;
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f).connect(g).connect(master);
  src.start(t0);
}

// Notas (Hz) para las melodías cortas.
const N = { C4: 262, E4: 330, G4: 392, A4: 440, C5: 523, D5: 587, E5: 659, G5: 784, A5: 880, C6: 1047 };

export type SoundName =
  | "on"
  | "step"
  | "coin"
  | "tienda"
  | "instituto"
  | "pasteleria"
  | "taller"
  | "citaya"
  | "movil"
  | "continuar"
  | "inicio"
  | "click";

export function play(name: SoundName, variant = 0) {
  if (!on) return;
  switch (name) {
    case "on":
      tone(N.C5, 0.09, "square", 0.4);
      tone(N.G5, 0.14, "square", 0.4, 0.09);
      break;
    case "step":
      noise(0.05, 0.16, 0, variant % 2 ? 700 : 900);
      break;
    case "coin":
      tone(N.E5 + variant * 40, 0.07, "square", 0.32);
      tone(N.A5 + variant * 40, 0.16, "square", 0.32, 0.07);
      break;
    case "click":
      tone(N.G5, 0.05, "square", 0.3);
      break;
    case "inicio":
      tone(N.G4, 0.1, "triangle", 0.5);
      tone(N.C5, 0.18, "triangle", 0.5, 0.1);
      break;
    case "tienda": // puerta automática: timbre de dos notas
      tone(N.E5, 0.18, "sine", 0.6);
      tone(N.C5, 0.3, "sine", 0.6, 0.18);
      noise(0.25, 0.1, 0.05, 500);
      break;
    case "instituto": // fanfarria de graduación
      [N.C5, N.E5, N.G5, N.C6].forEach((f, i) => tone(f, i === 3 ? 0.4 : 0.12, "square", 0.34, i * 0.11));
      break;
    case "pasteleria": // campanita de puerta
      tone(N.C6, 0.5, "sine", 0.5);
      tone(N.G5, 0.6, "sine", 0.35, 0.12);
      break;
    case "taller": // golpes de martillo y una nota grave
      [0, 0.2, 0.4].forEach((d, i) => {
        noise(0.08, 0.5, d, 2400);
        tone(180 - i * 10, 0.09, "square", 0.25, d);
      });
      break;
    case "citaya": // notificación
      tone(N.A5, 0.08, "triangle", 0.5);
      tone(N.E5, 0.08, "triangle", 0.5, 0.1);
      tone(N.A5, 0.2, "triangle", 0.5, 0.2);
      break;
    case "movil": // deslizar y aceptar
      tone(300, 0.18, "sawtooth", 0.18, 0, 900);
      tone(N.E5, 0.08, "square", 0.3, 0.2);
      tone(N.A5, 0.18, "square", 0.3, 0.28);
      break;
    case "continuar": // insertar moneda + jingle
      tone(N.A5, 0.06, "square", 0.4);
      tone(N.C6, 0.3, "square", 0.4, 0.06);
      [N.C5, N.E5, N.G5, N.E5, N.G5, N.C6].forEach((f, i) => tone(f, 0.1, "square", 0.28, 0.45 + i * 0.1));
      break;
  }
}
