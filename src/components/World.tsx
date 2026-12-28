"use client";

import Link from "next/link";
import { ArrowRight, ChevronsDown, Download, Volume2, VolumeX } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { contact, profile, statusMeta, publicCases, story } from "@/data/portfolio";
import type { ZoneId } from "@/data/portfolio";
import { isSoundOn, play, setSound, soundSupported } from "@/lib/sound";
import type { SoundName } from "@/lib/sound";
import { AVATAR_BOX, Avatar, Pixels } from "./pixel/Pixels";
import type { OutfitId } from "./pixel/Pixels";
import { GROUND, Skyline, Street, Streetlight, ZONE_H, ZONE_W, ZoneArt, seededStars } from "./pixel/zones";

const zones: ZoneId[] = ["inicio", ...story.map((s) => s.zone)];

/* Qué ropa lleva Gustavo en cada etapa */
const OUTFIT_BY_ZONE: Record<ZoneId, OutfitId> = {
  inicio: "casual",
  tienda: "tienda",
  instituto: "egresado",
  pasteleria: "pastelero",
  taller: "taller",
  citaya: "equipo",
  movil: "casual",
  continuar: "final",
};

/*
 * Un día que pasa mientras caminas: noche → amanecer → mediodía → tarde → atardecer → noche.
 * Un punto de color por zona; entre zonas se interpolan.
 */
const SKY_KEYS = [
  { sky: "#0d0b24", band: "#15123a", day: 0 },
  { sky: "#3b3f8f", band: "#ff9a76", day: 0.55 },
  { sky: "#4aa8f0", band: "#a9dcff", day: 1 },
  { sky: "#5b9fe0", band: "#ffd59e", day: 0.9 },
  { sky: "#5a3d8f", band: "#ff7b54", day: 0.45 },
  { sky: "#1b1650", band: "#3b2a7a", day: 0.1 },
  { sky: "#0d0b24", band: "#2a0f3d", day: 0 },
];

function mixHex(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(",")})`;
}

function skyAt(z: number) {
  const i = Math.max(0, Math.min(SKY_KEYS.length - 2, Math.floor(z)));
  const t = clamp(z - i);
  const a = SKY_KEYS[i];
  const b = SKY_KEYS[i + 1];
  return { sky: mixHex(a.sky, b.sky, t), band: mixHex(a.band, b.band, t), day: a.day + (b.day - a.day) * t };
}

const sunRows = ["...yyy...", ".yyyyyyy.", ".yyoyyyy.", "yyyyyyyyy", "yyyyyyyyy", "yyyyyyyyy", ".yyyyyyy.", ".yyyyyyy.", "...yyy..."];
const moonRows = ["..mmmm.", ".mmm...", "mmm....", "mmm....", "mmm....", ".mmm...", "..mmmm."];
const cloudRows = ["...wwww.....", ".wwwwwwww.w.", "wwwwwwwwwwww", ".wwwwwwwwww."];
const CLOUDS = [
  { top: "12%", size: 1.6, dur: 70, delay: -10 },
  { top: "22%", size: 1.1, dur: 55, delay: -35 },
  { top: "8%", size: 0.9, dur: 85, delay: -60 },
  { top: "30%", size: 1.3, dur: 64, delay: -22 },
];
const N = zones.length;
const WORLD_W = N * ZONE_W;
const FAR = 0.45; // velocidad relativa del skyline lejano
const FAR_W = Math.ceil(WORLD_W * FAR + ZONE_W * 2);

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Convierte el avance del scroll en posición de cámara, con pausa en cada local. */
function zoneFromProgress(p: number) {
  const z = p * (N - 1);
  const i = Math.min(N - 2, Math.floor(z));
  const fr = z - i;
  return i + smooth(clamp((fr - 0.22) / 0.56));
}

function useTyped(text: string, active: boolean) {
  const [count, setCount] = useState(text.length);
  useEffect(() => {
    if (!active) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const n = Math.min(text.length, Math.floor(((t - start) / 1000) * 150));
      setCount(n);
      if (n < text.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, active]);
  return text.slice(0, count);
}

function Dialog({ index }: { index: number }) {
  const lvl = story[index - 1];
  const typed = useTyped(lvl?.text ?? "", Boolean(lvl));
  if (!lvl) return null;
  const project = lvl.caseSlug ? publicCases.find((c) => c.slug === lvl.caseSlug) : undefined;
  const done = typed.length === lvl.text.length;

  return (
    <div key={lvl.zone} className="pixel-box fade-up w-full max-w-xl p-5 sm:p-6">
      <p className="font-hud text-lg uppercase leading-none tracking-wide text-[#c8f031]">
        Nivel {lvl.level} / {String(story.length).padStart(2, "0")}
      </p>
      <h2 className="mt-2 font-pixel text-3xl leading-none sm:text-4xl">{lvl.title}</h2>
      <p className="mt-2 font-hud text-lg leading-tight text-[#ffd23f]">{lvl.place}</p>

      <p className="sr-only">{lvl.text}</p>
      <p aria-hidden="true" className={`mt-4 min-h-[6.5em] text-[0.95rem] leading-relaxed text-[#e4e0ff] sm:text-base ${done ? "" : "caret"}`}>
        {typed}
      </p>

      {lvl.loot.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Lo que gané en este nivel">
          {lvl.loot.map((l) => (
            <li key={l} className="bg-[#1d1950] px-2 py-0.5 font-hud text-base leading-tight text-[#c8f031]">
              + {l}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        {project && (
          <>
            <Link
              href={`/proyectos/${project.slug}`}
              className="group inline-flex items-center gap-2 bg-[#c8f031] px-4 py-2 font-hud text-lg uppercase leading-none text-[#0d0b24]"
            >
              Ver el caso
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <span className="font-hud text-base text-[#b0abd6]">{statusMeta[project.status].label}</span>
          </>
        )}
        {lvl.detail && (
          <a href="#experiencia" className="font-hud text-lg uppercase text-[#ab98ff] underline underline-offset-4">
            Ver detalle completo
          </a>
        )}
        {lvl.zone === "continuar" && (
          <Link
            href="/#contacto"
            className="pulse group inline-flex items-center gap-2 bg-[#c8f031] px-5 py-2.5 font-pixel text-xl leading-none text-[#0d0b24]"
          >
            SÍ, hablemos
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </div>
  );
}

/* Cada nivel pinta sus conocimientos con un color del mundo. */
const levelColors = ["#ffd23f", "#ab98ff", "#ff8fb1", "#c8f031", "#4cc9f0", "#ff8a3d", "#f4f1ff"];
const TOTAL_SKILLS = story.reduce((n, s) => n + s.skills.length, 0);

/** Mochila: los conocimientos se suman a medida que avanzas por los niveles. */
/* Tiempos de las monedas de conocimiento (ms) */
const COIN_START = 350;
const COIN_STEP = 210;
const COIN_DUR = 1100;
/** Momento en que la moneda j llega al avatar y se absorbe. */
const absorbAt = (j: number) => COIN_START + j * COIN_STEP + Math.round(COIN_DUR * 0.95);

const coinRows = ["..yyyy..", ".yyooyyy", "yyoyyyyy", "yyoyyyyy", "yyoyyyyy", "yyyyyyyy", ".yyyyyy.", "..yyyy.."];

/**
 * Cada conocimiento sale del local como una moneda, flota un momento con su nombre
 * y vuela en arco hasta el pecho del avatar, que la absorbe con un brillo.
 */
function CoinBurst({
  skills,
  from,
  to,
  scale,
  vw,
}: {
  skills: string[];
  from: { x: number; y: number };
  to: { x: number; y: number };
  scale: number;
  vw: number;
}) {
  const n = skills.length;
  const gap = Math.min(11 * scale, (vw - 64) / Math.max(1, n - 1));
  const size = Math.max(30, 6 * scale);
  return (
    <div className="coin-layer pointer-events-none absolute inset-0 z-20" aria-hidden="true">
      {skills.map((skill, j) => {
        const sx = Math.min(vw - 32, Math.max(32, from.x + (j - (n - 1) / 2) * gap));
        const sy = from.y + (j % 2) * 5 * scale;
        return (
          <div
            key={skill}
            className="coin"
            style={
              {
                left: sx,
                top: sy,
                "--dx": `${to.x - sx}px`,
                "--dy": `${to.y - sy}px`,
                animationDelay: `${COIN_START + j * COIN_STEP}ms`,
                animationDuration: `${COIN_DUR}ms`,
              } as React.CSSProperties
            }
          >
            <svg viewBox="0 0 8 8" shapeRendering="crispEdges" className="coin-spin" style={{ width: size, height: size }}>
              <Pixels rows={coinRows} palette={{ y: "#ffd23f", o: "#fff3b0" }} />
            </svg>
          </div>
        );
      })}
      {/* Al absorber cada moneda, su nombre sube flotando sobre la cabeza */}
      {skills.map((skill, j) => (
        <span
          key={`p-${skill}`}
          className="pickup"
          style={{
            // Alterna izquierda/derecha y altura para que los nombres no se encimen.
            left: (() => {
              const half = (skill.length + 2) * 5 + 10; // mitad aproximada del texto, para no salirse de la pantalla
              return Math.min(vw - half, Math.max(half, to.x + (j % 2 ? 1 : -1) * 10 * scale));
            })(),
            top: to.y - 12 * scale - (j % 3) * 4 * scale,
            animationDelay: `${absorbAt(j)}ms`,
          }}
        >
          + {skill}
        </span>
      ))}
      {/* Brillo del avatar cada vez que absorbe una moneda */}
      <div
        className="absorb-aura"
        style={{
          left: to.x,
          top: to.y,
          width: 20 * scale,
          height: 20 * scale,
          animationDelay: `${absorbAt(0) - 60}ms`,
          animationIterationCount: n,
          animationDuration: `${COIN_STEP}ms`,
        }}
      />
    </div>
  );
}

function Backpack({ active }: { active: number }) {
  const collected = story
    .slice(0, active)
    .flatMap((s, li) => s.skills.map((skill) => ({ skill, li })))
    .reverse(); // lo más reciente primero
  const visible = active > 0;

  return (
    <div
      className={`absolute inset-x-0 bottom-0 z-20 border-t-4 border-[#f4f1ff] bg-[#0d0b24]/92 transition-transform duration-500 ease-out-expo ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-live="polite"
    >
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2.5 sm:px-6 sm:py-3">
        <div className="shrink-0 text-[#f4f1ff]">
          <p className="font-hud text-base uppercase leading-none text-[#ffd23f] sm:text-lg">Mochila</p>
          <p className="font-sans font-extrabold text-2xl leading-none tabular-nums sm:text-3xl">
            {collected.length}
            <span className="text-base text-[#9690c2] sm:text-lg">/{TOTAL_SKILLS}</span>
          </p>
        </div>
        <ul
          className="flex max-h-[1.9rem] min-w-0 flex-1 flex-wrap gap-1.5 overflow-hidden sm:max-h-[4.1rem]"
          aria-label="Conocimientos recogidos"
        >
          {collected.map(({ skill, li }) => (
            <li
              key={skill}
              className={`px-2 py-0.5 font-hud text-base leading-tight text-[#0d0b24] sm:text-lg ${li === active - 1 ? "pop-in" : ""}`}
              style={{
                background: levelColors[li % levelColors.length],
                // Entra a la mochila justo cuando su moneda llega al avatar.
                ...(li === active - 1 ? { animationDelay: `${absorbAt(story[li].skills.indexOf(skill))}ms` } : {}),
              }}
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function World() {
  const sectionRef = useRef<HTMLElement>(null);
  const nearRef = useRef<SVGSVGElement>(null);
  const farRef = useRef<SVGSVGElement>(null);
  const walkerRef = useRef<SVGSVGElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const cloudsRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const moonRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [sound, setSoundState] = useState(false);
  const [canSound, setCanSound] = useState(false);
  const [view, setView] = useState({ w: 1280, h: 800 });
  /* Hasta medir la pantalla, la escena no se muestra: si no, se dibuja con medidas falsas y "salta". */
  const [ready, setReady] = useState(false);

  const wide = view.w >= 1024;
  const scale = Math.min(view.h / 100, view.w / (wide ? 170 : 115));
  /* Punto de la pantalla donde se centra el local activo */
  const anchor = view.w * (wide ? 0.63 : 0.5);
  /* En móvil la escena sube para dejar sitio a la mochila */
  const lift = wide ? 0 : 58;
  const hidden = ready ? "" : "invisible";

  useEffect(() => {
    setCanSound(soundSupported());
  }, []);

  const toggleSound = () => {
    const next = !isSoundOn();
    setSound(next);
    setSoundState(next);
  };

  // Al llegar a cada local suena su efecto, y cada conocimiento tintinea al llegar a la mochila.
  useEffect(() => {
    if (!sound) return;
    const zone = zones[active] as SoundName;
    play(zone);
    const timers: number[] = [];
    if (active > 0) {
      story[active - 1].skills.forEach((_, j) => {
        timers.push(window.setTimeout(() => play("coin", j % 4), absorbAt(j)));
      });
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [active, sound]);

  useEffect(() => {
    const onResize = () => {
      setView({ w: window.innerWidth, h: window.innerHeight });
      setReady(true);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    let cur = -1;
    let raf = 0;
    let last = performance.now();
    let shown = 0;
    let lastSky = -1;
    let lastStep = 0;
    let stepN = 0;
    const s = scale;
    const ax = anchor;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const target = () => {
      const el = sectionRef.current;
      if (!el) return 0;
      const scrollable = el.offsetHeight - window.innerHeight;
      const p = clamp(-el.getBoundingClientRect().top / Math.max(1, scrollable));
      return zoneFromProgress(p);
    };

    const frame = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const goal = target();
      if (cur < 0) cur = goal;
      const delta = goal - cur;
      cur += delta * (1 - Math.exp(-dt * 7));

      // Cámara: el local de cada nivel queda centrado en pantalla.
      const camX = (cur * ZONE_W + 84) * s;
      if (nearRef.current) nearRef.current.style.transform = `translate3d(${Math.round(ax - camX)}px,0,0)`;
      if (farRef.current) farRef.current.style.transform = `translate3d(${Math.round(ax - camX * FAR - ZONE_W * s)}px,0,0)`;

      const walker = walkerRef.current;
      if (walker) {
        walker.classList.toggle("is-walking", Math.abs(delta) > 0.004);
        // Pasos: un golpecito cada ~0.23 s mientras camina (solo con el sonido activado).
        if (Math.abs(delta) > 0.004 && t - lastStep > 230 && isSoundOn()) {
          lastStep = t;
          play("step", stepN++);
        }
        if (Math.abs(delta) > 0.004) walker.style.transform = `translateX(-50%) scaleX(${delta < 0 ? -1 : 1})`;
      }
      if (introRef.current) {
        const o = clamp(1 - cur * 2.2);
        introRef.current.style.opacity = String(o);
        introRef.current.style.visibility = o < 0.02 ? "hidden" : "visible";
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${cur / (N - 1)})`;

      // Cielo según la hora del "día" que se recorre. Solo capas del tamaño de la pantalla:
      // la calle no se vuelve a pintar.
      const k = Math.round(cur * 100);
      if (k !== lastSky) {
        lastSky = k;
        const sk = skyAt(cur);
        if (skyRef.current) skyRef.current.style.background = sk.sky;
        if (bandRef.current) bandRef.current.style.background = `linear-gradient(to bottom, transparent, ${sk.band})`;
        if (starsRef.current) starsRef.current.style.opacity = String(clamp(1 - sk.day * 2));
        if (cloudsRef.current) cloudsRef.current.style.opacity = String(clamp((sk.day - 0.25) * 1.4) * 0.9);
        if (farRef.current) farRef.current.style.opacity = String(0.6 - sk.day * 0.25);

        // El sol cruza el cielo entre el amanecer y el atardecer.
        const u = clamp((cur - 0.55) / (4.6 - 0.55));
        const sunO = clamp(Math.min((cur - 0.55) / 0.35, (4.6 - cur) / 0.35));
        if (sunRef.current) {
          const sx = vw * (0.06 + 0.86 * u);
          const sy = vh * 0.12 + (1 - Math.sin(Math.PI * u)) * vh * 0.32;
          sunRef.current.style.transform = `translate3d(${Math.round(sx)}px,${Math.round(sy)}px,0)`;
          sunRef.current.style.opacity = String(sunO);
        }
        if (moonRef.current) {
          const mo = Math.max(clamp(1 - cur / 0.6), clamp((cur - 4.55) / 0.5));
          moonRef.current.style.opacity = String(mo);
        }
      }

      const idx = Math.round(cur);
      if (idx !== shown) {
        shown = idx;
        setActive(idx);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [scale, anchor]);

  const lights = useMemo(() => Array.from({ length: N * 2 }, (_, i) => i * (ZONE_W / 2) + 18), []);

  return (
    <section ref={sectionRef} id="mundo" aria-label="Mi historia" className="relative" style={{ height: `${N * 100}svh` }}>
      {/* Anclas de navegación por nivel */}
      <div id="inicio" className="pointer-events-none absolute inset-x-0 top-0 h-[100svh]" />
      <div id="historia" className="pointer-events-none absolute inset-x-0 h-px" style={{ top: "100svh" }} />

      <div ref={skyRef} className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: SKY_KEYS[0].sky }}>
        {/* Cielo: banda de horizonte, estrellas, nubes, sol y luna (fijos a la pantalla) */}
        <div ref={bandRef} className="absolute inset-x-0 bottom-0 h-[60%]" aria-hidden="true" />
        <div ref={starsRef} className={`absolute inset-x-0 top-0 h-[55%] ${hidden}`} aria-hidden="true">
          {seededStars.map((st, i) => (
            <span
              key={i}
              className={`absolute bg-[#f4f1ff] ${i % 4 === 0 ? "px-twinkle" : ""}`}
              style={{ left: `${st.x}%`, top: `${st.y}%`, width: scale * 0.8, height: scale * 0.8, animationDelay: `${(i % 7) * 0.4}s` }}
            />
          ))}
        </div>
        <div ref={cloudsRef} className="absolute inset-0" style={{ opacity: 0 }} aria-hidden="true">
          {CLOUDS.map((c, i) => (
            <svg
              key={i}
              viewBox="0 0 12 4"
              shapeRendering="crispEdges"
              className="px-cloud absolute left-0"
              style={{ top: c.top, width: 12 * scale * c.size, height: 4 * scale * c.size, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }}
            >
              <Pixels rows={cloudRows} palette={{ w: "#ffffff" }} />
            </svg>
          ))}
        </div>
        <div ref={sunRef} className="absolute left-0 top-0 will-change-transform" style={{ opacity: 0 }} aria-hidden="true">
          <svg viewBox="0 0 9 9" shapeRendering="crispEdges" style={{ width: 9 * scale, height: 9 * scale, marginLeft: -4.5 * scale }}>
            <Pixels rows={sunRows} palette={{ y: "#ffd23f", o: "#fff3b0" }} />
          </svg>
        </div>
        <div ref={moonRef} className={`absolute right-[12%] top-[16%] ${hidden}`} aria-hidden="true">
          <svg viewBox="0 0 7 7" shapeRendering="crispEdges" style={{ width: 7 * scale, height: 7 * scale }}>
            <Pixels rows={moonRows} palette={{ m: "#ffe9a8" }} />
          </svg>
        </div>

        {/* Capa lejana: skyline en silueta */}
        <svg
          ref={farRef}
          className={`absolute left-0 will-change-transform ${hidden}`}
          style={{ bottom: lift, opacity: 0.6 }}
          width={FAR_W * scale}
          height={ZONE_H * scale}
          viewBox={`0 0 ${FAR_W} ${ZONE_H}`}
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <Skyline width={FAR_W} />
        </svg>

        {/* Capa cercana: calle y locales */}
        <svg
          ref={nearRef}
          className={`absolute left-0 will-change-transform ${hidden}`}
          style={{ bottom: lift }}
          width={WORLD_W * scale}
          height={ZONE_H * scale}
          viewBox={`0 0 ${WORLD_W} ${ZONE_H}`}
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <Street width={WORLD_W} />
          {zones.map((z, i) => (
            <g key={z} transform={`translate(${i * ZONE_W},0)`}>
              <ZoneArt zone={z} />
            </g>
          ))}
          {lights.map((x) => (
            <Streetlight key={x} x={x} />
          ))}
        </svg>

        {/* Gustavo: siempre al centro, la calle se mueve bajo sus pies */}
        <svg
          ref={walkerRef}
          className={`walker absolute will-change-transform ${hidden}`}
          style={{
            left: anchor - 30 * scale,
            bottom: lift + (ZONE_H - GROUND) * scale,
            width: AVATAR_BOX.w * scale,
            height: AVATAR_BOX.h * scale,
            transform: "translateX(-50%)",
          }}
          viewBox={`${AVATAR_BOX.x} ${AVATAR_BOX.y} ${AVATAR_BOX.w} ${AVATAR_BOX.h}`}
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <Avatar x={0} y={0} bob={false} outfit={OUTFIT_BY_ZONE[zones[active]]} />
        </svg>

        {/* Destello al cambiar de atuendo */}
        {active > 0 && (
          <div
            key={`flash-${active}`}
            className="outfit-flash pointer-events-none absolute z-10"
            style={{
              left: anchor - 30 * scale,
              bottom: lift + (ZONE_H - GROUND) * scale,
              width: AVATAR_BOX.w * scale,
              height: AVATAR_BOX.h * scale,
            }}
            aria-hidden="true"
          >
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="outfit-spark" style={{ ["--a" as string]: `${i * 60}deg` }} />
            ))}
          </div>
        )}

        {/* Sonido: apagado por defecto */}
        {canSound && (
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={sound}
            aria-label={sound ? "Silenciar el sonido del juego" : "Activar el sonido del juego"}
            className={`absolute right-3 z-20 ${active === 0 ? "top-20" : "bottom-24"} sm:top-auto inline-flex items-center gap-2 border-2 border-[#f4f1ff] bg-[#0d0b24]/90 px-3 py-1.5 font-hud text-lg uppercase leading-none text-[#f4f1ff] transition-colors hover:border-[#c8f031] hover:text-[#c8f031] sm:bottom-28 sm:right-5`}
          >
            {sound ? <Volume2 className="size-5" aria-hidden /> : <VolumeX className="size-5" aria-hidden />}
            Sonido: {sound ? "sí" : "no"}
          </button>
        )}

        {/* Barra de experiencia */}
        <div className="absolute inset-x-0 top-16 z-10 h-1.5 bg-black/30">
          <div ref={barRef} className="h-full origin-left bg-[#c8f031]" style={{ transform: "scaleX(0)" }} />
        </div>

        {/* Pantalla de inicio */}
        <div ref={introRef} className="absolute inset-x-0 top-0 z-10 pt-24 sm:pt-28">
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <picture>
              {/* En celular la foto grande está oculta: así no se descarga. */}
              <source media="(min-width: 768px)" srcSet="/fotos/gustavo-hero-640.webp" />
              <img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="Gustavo Anampa Ventura sonriendo en las dunas de Ica, Perú" width={900} height={900} className="pointer-events-none absolute right-4 top-0 hidden aspect-[4/5] w-52 rotate-2 border-4 border-[#c8f031] object-cover shadow-[8px_8px_0_#3a24b0] md:block lg:right-6 lg:w-64" />
            </picture>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/fotos/gustavo-retrato-240.webp" alt="" width={120} height={120} className="mb-3 size-16 border-4 border-[#c8f031] object-cover shadow-[4px_4px_0_#3a24b0] md:hidden" />
            <p className="font-hud text-xl uppercase text-[#ffd23f]">Jugador 1 · {profile.location}</p>
            <h1 className="mt-2 font-pixel text-[clamp(3.5rem,13vw,9rem)] leading-[0.85] text-[#c8f031] [text-shadow:4px_4px_0_#3a24b0]">
              {profile.name.toUpperCase()}{" "}
              <span className="mt-1 block text-[clamp(1.6rem,6vw,4.25rem)] leading-none text-fg [text-shadow:3px_3px_0_#3a24b0]">{profile.surname.toUpperCase()}</span>
            </h1>
            <p className="mt-4 font-hud text-lg uppercase leading-tight text-fg sm:text-3xl">{profile.role}</p>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted sm:text-lg">
              ¿Cómo alguien que pasó por tiendas, soporte técnico y logística terminó diseñando sistemas? Desliza y camina conmigo.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/#contacto"
                className="pulse group inline-flex items-center gap-2 rounded-full bg-[#c8f031] px-6 py-3 font-semibold text-[#0d0b24]"
              >
                Hablemos
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/#casos"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-6 py-3 font-semibold text-fg backdrop-blur-sm hover:bg-surface-2"
              >
                Ver casos de estudio
              </Link>
              {contact.cvUrl && (
                <a href={contact.cvUrl} download className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-muted underline underline-offset-4 hover:text-fg">
                  <Download className="size-4" />
                  CV
                </a>
              )}
              <a href="#resumen" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-muted underline underline-offset-4 hover:text-fg">
                Saltar el recorrido
              </a>
            </div>
          </div>
          <p className="absolute inset-x-0 top-[calc(100svh-7.5rem)] flex justify-center">
            <span className="pixel-box inline-flex items-center gap-2 px-4 py-2 font-hud text-xl uppercase">
              <ChevronsDown className="size-5 animate-bounce text-[#c8f031]" />
              Desliza para caminar
            </span>
          </p>
        </div>

        {/* Diálogo del nivel actual */}
        <div className="absolute inset-x-0 top-20 z-10 sm:top-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">{active > 0 && <Dialog index={active} />}</div>
        </div>

        {/* Aviso flotante sobre el avatar al recoger conocimientos */}
        {active > 0 && story[active - 1].skills.length > 0 && (
          <div
            key={`toast-${active}`}
            className="toast-up pointer-events-none absolute z-20 whitespace-nowrap bg-[#ffd23f] px-2 py-0.5 font-hud text-base leading-tight sm:text-lg text-[#0d0b24] shadow-[0_3px_0_#0d0b24]"
            style={{ left: Math.max(anchor - 30 * scale, 120), bottom: lift + (ZONE_H - GROUND + 21) * scale }}
          >
            +{story[active - 1].skills.length} conocimientos
          </div>
        )}

        {/* Monedas de conocimiento que el avatar absorbe */}
        {active > 0 && story[active - 1].skills.length > 0 && (
          <CoinBurst
            key={`coins-${active}`}
            skills={story[active - 1].skills}
            from={{ x: anchor, y: view.h - lift - 50 * scale }}
            to={{ x: anchor - 30 * scale, y: view.h - lift - (ZONE_H - GROUND + 10) * scale }}
            scale={scale}
            vw={view.w}
          />
        )}

        <Backpack active={active} />
      </div>

      {/* Transcripción para lectores de pantalla */}
      <ol className="sr-only">
        {story.map((s) => (
          <li key={s.zone}>
            Nivel {s.level}: {s.title}. {s.place}. {s.text}
          </li>
        ))}
      </ol>
    </section>
  );
}
