import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../Bioestimuladores/theme"; // carga las fuentes locales
import { InstagramGlyph } from "../lib/brand";
import TAMANOS from "./tamanos.json";
import { Escena, Media, RecapConfig } from "./types";

const FPS = 30;
const OV = 0.4; // solapamiento entre escenas (transición)
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const prog = (t: number, at: number, dur = 0.5) => interpolate(t, [at, at + dur], [0, 1], { ...clamp, easing: ease });
const spr = (t: number, at: number, damping = 12) => spring({ frame: Math.max(0, (t - at) * FPS), fps: FPS, config: { damping, stiffness: 140, mass: 0.7 } });
const SANS = '"Montserrat", sans-serif';
const BIG = '"Anton", sans-serif';
const SERIF = '"Fraunces", serif';

/* ───────────── Motion blur direccional (filtros SVG por nivel) ───────────── */
const MB = 10;
const MotionBlurDefs: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <defs>
      {Array.from({ length: MB }, (_, i) => (
        <React.Fragment key={i}>
          <filter id={`rbx${i + 1}`} x="-30%" y="-5%" width="160%" height="110%">
            <feGaussianBlur stdDeviation={`${(i + 1) * 6} 0`} />
          </filter>
          <filter id={`rby${i + 1}`} x="-5%" y="-30%" width="110%" height="160%">
            <feGaussianBlur stdDeviation={`0 ${(i + 1) * 6}`} />
          </filter>
        </React.Fragment>
      ))}
    </defs>
  </svg>
);
const mb = (axis: "x" | "y", amount: number) => {
  const lvl = Math.round(Math.min(1, Math.max(0, amount)) * MB);
  return lvl > 0 ? `url(#rb${axis}${lvl})` : "none";
};
// Velocidad (0–1) de una curva de progreso en t: se usa para dosificar el blur.
const vel = (f: (t: number) => number, t: number, scale = 1) => Math.min(1, Math.abs(f(t + 1 / FPS) - f(t)) * FPS * 0.12 * scale);

/* ───────────── Planificación ───────────── */
export const planRecap = (cfg: RecapConfig) => {
  let at = 0;
  const items = cfg.escenas.map((e, i) => {
    const from = at;
    at += e.dur - (i < cfg.escenas.length - 1 ? OV : 0);
    return { e, from, i };
  });
  return { items, total: at };
};

const useT = () => useCurrentFrame() / FPS;
const fotoSrc = (n: string) => staticFile(`recap/fotos/${n}.jpg`);
const clipSrc = (c: string) => staticFile(c.includes("/") ? `${c}.mp4` : `recap/clips/${c}.mp4`);
const tam = (n: string): [number, number] => ((TAMANOS as Record<string, number[]>)[n] as [number, number]) ?? [1000, 1400];

/* ───────────── Piezas ───────────── */

// Foto o clip a pantalla completa con movimiento de cámara.
const Plano: React.FC<{ m: Media; t: number; dur: number; zoom?: number }> = ({ m, t, dur, zoom = 0.12 }) => {
  const [fx, fy] = m.foco ?? [0.5, 0.35];
  const k = interpolate(t, [0, dur], [1.04, 1.04 + zoom], clamp);
  const style: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover", objectPosition: `${fx * 100}% ${fy * 100}%`, transform: `scale(${k})`, transformOrigin: `${fx * 100}% ${fy * 100}%` };
  if (m.clip) return <OffthreadVideo src={clipSrc(m.clip)} startFrom={Math.round((m.desde ?? 0) * FPS)} playbackRate={m.vel ?? 1} muted style={style} />;
  return <Img src={fotoSrc(m.foto!)} style={style} />;
};

// Texto cinético: palabras que suben con resorte y desenfoque.
const Kinetic: React.FC<{ text: string; t: number; at: number; size: number; color?: string; font?: string; italic?: boolean; weight?: number; glow?: string; stagger?: number; upper?: boolean; spacing?: number; align?: "center" | "left" }> = ({
  text, t, at, size, color = "#fff", font = SANS, italic = true, weight = 900, glow, stagger = 0.06, upper, spacing = -1, align = "center",
}) => {
  const words = text.split(" ");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: align === "center" ? "center" : "flex-start", gap: `0 ${size * 0.24}px`, lineHeight: 1.02 }}>
      {words.map((w, i) => {
        const s0 = at + i * stagger;
        const p = spr(t, s0, 11);
        const b = (1 - prog(t, s0, 0.35)) * 14;
        return (
          <span
            key={i}
            style={{
              display: "inline-block", fontFamily: font, fontStyle: italic ? "italic" : "normal", fontWeight: weight, fontSize: size, color, letterSpacing: spacing,
              textTransform: upper ? "uppercase" : "none",
              transform: `translateY(${(1 - p) * size * 0.7}px) scale(${0.8 + 0.2 * p})`, opacity: Math.min(1, p * 1.6), filter: b > 0.3 ? `blur(${b}px)` : "none",
              textShadow: glow ? `0 0 18px ${glow}, 0 0 46px ${glow}, 0 0 90px ${glow}88` : "0 8px 34px rgba(0,0,0,.45), 0 2px 6px rgba(0,0,0,.35)",
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

const Sup: React.FC<{ text: string; t: number; at: number; color: string }> = ({ text, t, at, color }) => {
  const p = prog(t, at, 0.5);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center", opacity: p, transform: `translateY(${(1 - p) * 20}px)`, marginBottom: 22 }}>
      <div style={{ width: 60 * p, height: 4, background: color, borderRadius: 2 }} />
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, letterSpacing: 7, textTransform: "uppercase", color }}>{text}</div>
      <div style={{ width: 60 * p, height: 4, background: color, borderRadius: 2 }} />
    </div>
  );
};

// Fondo de color con formas animadas (anillos, manchas y puntos).
const Formas: React.FC<{ t: number; bg: string; a1: string; a2: string; seed: number }> = ({ t, bg, a1, a2, seed }) => {
  const r = (k: number) => Math.abs(Math.sin(seed * 12.9898 + k * 78.233) * 43758.5453) % 1;
  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
      {[0, 1].map((k) => {
        const x = 200 + r(k) * 680 + Math.sin(t * 0.6 + k * 2) * 90;
        const y = 300 + r(k + 5) * 1300 + Math.cos(t * 0.5 + k) * 120;
        const s = 700 + r(k + 9) * 400;
        return <div key={k} style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: `${42 + 10 * Math.sin(t + k)}% ${58 - 8 * Math.cos(t * 1.3)}% ${50 + 9 * Math.sin(t * 0.8)}% ${50}%`, background: k ? a2 : a1, opacity: 0.55, filter: "blur(70px)", transform: `rotate(${t * 20 + k * 90}deg)` }} />;
      })}
      {[0, 1, 2].map((k) => {
        const s = 520 + k * 260;
        return <div key={`r${k}`} style={{ position: "absolute", left: 540 - s / 2 + (r(k + 3) - 0.5) * 300, top: 960 - s / 2 + (r(k + 7) - 0.5) * 700, width: s, height: s, borderRadius: "50%", border: `${k === 1 ? 3 : 2}px ${k === 2 ? "dashed" : "solid"} rgba(255,255,255,.22)`, transform: `rotate(${t * (14 - k * 6)}deg) scale(${1 + 0.04 * Math.sin(t * 2 + k)})` }} />;
      })}
      {Array.from({ length: 22 }, (_, k) => {
        const x = (r(k + 20) * 1080 + t * (12 + (k % 5) * 6)) % 1080;
        const y = (r(k + 40) * 1920 - t * (30 + (k % 7) * 10) + 1920 * 6) % 1920;
        return <div key={`d${k}`} style={{ position: "absolute", left: x, top: y, width: 6 + (k % 3) * 4, height: 6 + (k % 3) * 4, borderRadius: "50%", background: "#fff", opacity: 0.18 + (k % 4) * 0.08 }} />;
      })}
    </AbsoluteFill>
  );
};

// Tarjeta de foto con borde blanco (polaroid) que entra volando.
const Polaroid: React.FC<{ foto: string; t: number; at: number; x: number; y: number; w: number; rot: number; from: [number, number] }> = ({ foto, t, at, x, y, w, rot, from }) => {
  const [iw, ih] = tam(foto);
  const h = Math.min(w * 1.45, (w * ih) / iw);
  const f = (tt: number) => spr(tt, at, 13);
  const p = f(t);
  const dx = from[0] * (1 - p), dy = from[1] * (1 - p);
  const v = vel(f, t, 1.4);
  const axis = Math.abs(from[0]) > Math.abs(from[1]) ? "x" : "y";
  return (
    <div style={{ position: "absolute", left: x - w / 2 - 18, top: y - h / 2 - 18, transform: `translate(${dx}px, ${dy}px) rotate(${rot * p + (1 - p) * rot * 3}deg) scale(${1.15 - 0.15 * Math.min(1, p)})`, opacity: t < at ? 0 : 1, filter: mb(axis, v) }}>
      <div style={{ background: "#fff", padding: "18px 18px 64px", borderRadius: 10, boxShadow: "0 30px 70px rgba(0,0,0,.45)" }}>
        <Img src={fotoSrc(foto)} style={{ width: w, height: h, objectFit: "cover", objectPosition: "50% 30%", display: "block", borderRadius: 4 }} />
      </div>
    </div>
  );
};

/* ───────────── Escenas ───────────── */

type SP = { e: Escena; cfg: RecapConfig; idx: number };

const EscenaView: React.FC<SP> = ({ e, cfg, idx }) => {
  const t = useT();
  const bg = e.fondo ?? cfg.fondos[idx % cfg.fondos.length];
  const a1 = cfg.acento, a2 = cfg.acento2;
  switch (e.tipo) {
    case "intro": {
      const p = spr(t, 0.2, 10);
      const ring = prog(t, 0.1, 1.2);
      return (
        <AbsoluteFill>
          <Formas t={t} bg={bg} a1={a1} a2={a2} seed={idx + 1} />
          {/* "2026" en eco */}
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", marginTop: 380 }}>
            {[3, 2, 1, 0].map((k) => {
              const pk = spr(t, 0.35 + k * 0.07, 12);
              return (
                <div key={k} style={{ position: "absolute", fontFamily: BIG, fontSize: 430, lineHeight: 1, letterSpacing: 4, color: k ? "transparent" : "#fff", WebkitTextStroke: k ? `3px ${k % 2 ? a1 : "#fff"}` : undefined, opacity: k ? 0.55 - k * 0.12 : 1, transform: `translateY(${(1 - pk) * 300 - k * 120 * pk}px) scale(${0.9 + 0.1 * pk})`, textShadow: k ? undefined : `0 0 60px ${a1}99` }}>
                  {e.anio}
                </div>
              );
            })}
          </AbsoluteFill>
          {/* foto circular */}
          <div style={{ position: "absolute", left: 540 - 250, top: 330, width: 500, height: 500, transform: `scale(${p})` }}>
            <svg width={560} height={560} style={{ position: "absolute", left: -30, top: -30, transform: `rotate(${t * 40}deg)` }}>
              <circle cx={280} cy={280} r={270} fill="none" stroke={a1} strokeWidth={6} strokeDasharray={`${1700 * ring} 1700`} strokeLinecap="round" />
            </svg>
            <Img src={fotoSrc(e.foto)} style={{ width: 500, height: 500, borderRadius: "50%", objectFit: "cover", objectPosition: "50% 22%", border: "8px solid #fff", boxShadow: "0 30px 80px rgba(0,0,0,.4)" }} />
          </div>
          <div style={{ position: "absolute", top: 230, left: 0, right: 0 }}>
            <Sup text={e.sup} t={t} at={0.15} color="#fff" />
          </div>
          <div style={{ position: "absolute", top: 1560, left: 60, right: 60 }}>
            <Kinetic text={e.sub} t={t} at={0.9} size={64} />
          </div>
        </AbsoluteFill>
      );
    }
    case "palabra": {
      const letters = e.palabra.split("");
      const flash = 1 - prog(t, 0.55, 0.4);
      return (
        <AbsoluteFill>
          <Formas t={t} bg={bg} a1={a1} a2={a2} seed={idx + 3} />
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 50 }}>
            <Sup text={e.sup} t={t} at={0.1} color="#fff" />
            <div style={{ display: "flex", justifyContent: "center" }}>
              {letters.map((ch, i) => {
                const p = spr(t, 0.4 + i * 0.045, 10);
                const size = Math.min(210, 1700 / letters.length);
                return (
                  <span key={i} style={{ display: "inline-block", fontFamily: BIG, fontSize: size, color: "#fff", transform: `translateY(${(1 - p) * 160}px) rotate(${(1 - p) * (i % 2 ? 20 : -20)}deg)`, opacity: Math.min(1, p * 2), textShadow: `${-6 * flash - 3}px 0 0 ${a2}, ${6 * flash + 3}px 0 0 ${a1}, 0 14px 40px rgba(0,0,0,.35)` }}>
                    {ch}
                  </span>
                );
              })}
            </div>
            {e.sub && <div style={{ marginTop: 40 }}><Kinetic text={e.sub} t={t} at={1.1} size={52} weight={600} /></div>}
          </AbsoluteFill>
        </AbsoluteFill>
      );
    }
    case "numero": {
      const c = interpolate(t, [0.3, 1.5], [0, e.numero], { ...clamp, easing: Easing.out(Easing.cubic) });
      const hit = spr(t, 1.5, 8);
      const fotos = e.fotos ?? [];
      return (
        <AbsoluteFill>
          <Formas t={t} bg={bg} a1={a1} a2={a2} seed={idx + 5} />
          {fotos.map((f, i) => {
            const pos = [[195, 400, -9], [885, 470, 8], [195, 1570, 7], [885, 1530, -6]][i % 4];
            return <Polaroid key={f} foto={f} t={t} at={0.2 + i * 0.15} x={pos[0]} y={pos[1]} w={225} rot={pos[2]} from={[i % 2 ? 900 : -900, 0]} />;
          })}
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 60 }}>
            {e.sup && <Sup text={e.sup} t={t} at={0.1} color="#fff" />}
            <div style={{ fontFamily: BIG, fontSize: 380, lineHeight: 0.95, color: "#fff", transform: `scale(${1 + 0.08 * Math.sin(hit * Math.PI)})`, textShadow: `-5px 0 0 ${a2}, 5px 0 0 ${a1}, 0 20px 60px rgba(0,0,0,.35)` }}>
              {e.prefijo ?? ""}
              {Math.round(c)}
              {e.sufijo ?? ""}
            </div>
            <div style={{ marginTop: 20, maxWidth: 900 }}>
              <Kinetic text={e.texto} t={t} at={0.7} size={66} />
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      );
    }
    case "mosaico": {
      const cols = 4, rows = 6, W = 1080 / cols, H = 1920 / rows;
      const z = interpolate(t, [0, e.dur], [1.25, 1.0], { ...clamp, easing: ease });
      const dim = prog(t, 1.0, 0.5);
      return (
        <AbsoluteFill style={{ background: "#0b0b0f" }}>
          <AbsoluteFill style={{ transform: `scale(${z}) rotate(${-4 + 4 * prog(t, 0, e.dur)}deg)` }}>
            {Array.from({ length: cols * rows }, (_, k) => {
              const f = e.fotos[k % e.fotos.length];
              const order = (k * 7) % (cols * rows);
              const p = spr(t, 0.05 + order * 0.025, 14);
              return (
                <div key={k} style={{ position: "absolute", left: (k % cols) * W, top: Math.floor(k / cols) * H, width: W, height: H, padding: 5, transform: `scale(${p})`, opacity: Math.min(1, p * 1.5) }}>
                  <Img src={fotoSrc(f)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%", borderRadius: 14 }} />
                </div>
              );
            })}
          </AbsoluteFill>
          <AbsoluteFill style={{ background: `radial-gradient(ellipse 620px 520px at 50% 50%, ${bg}EE 0%, ${bg}AA 55%, ${bg}00 100%)`, opacity: dim }} />
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 70 }}>
            {e.sup && <Sup text={e.sup} t={t} at={1.05} color="#fff" />}
            <Kinetic text={e.titulo} t={t} at={1.15} size={96} />
          </AbsoluteFill>
        </AbsoluteFill>
      );
    }
    case "top": {
      const n = e.items.length;
      const rowH = Math.min(230, 1050 / n);
      return (
        <AbsoluteFill>
          <Formas t={t} bg={bg} a1={a1} a2={a2} seed={idx + 7} />
          <div style={{ position: "absolute", top: 270, left: 70, right: 70 }}>
            <Kinetic text={e.titulo} t={t} at={0.1} size={88} align="left" />
          </div>
          {e.items.map((it, i) => {
            const at = 0.55 + i * 0.32;
            const f = (tt: number) => spr(tt, at, 14);
            const p = f(t);
            return (
              <div key={i} style={{ position: "absolute", left: 70, right: 70, top: 620 + i * rowH, height: rowH - 24, display: "flex", alignItems: "center", gap: 30, transform: `translateX(${(1 - p) * 1100}px)`, filter: mb("x", vel(f, t, 1.3)), opacity: t < at ? 0 : 1 }}>
                <div style={{ fontFamily: BIG, fontSize: rowH * 0.78, color: i === 0 ? a1 : "#fff", width: rowH * 0.62, textAlign: "center", textShadow: "0 10px 30px rgba(0,0,0,.3)" }}>{i + 1}</div>
                {it.foto && <Img src={fotoSrc(it.foto)} style={{ width: rowH - 40, height: rowH - 40, borderRadius: 18, objectFit: "cover", objectPosition: "50% 30%", border: "5px solid #fff", boxShadow: "0 16px 40px rgba(0,0,0,.35)" }} />}
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <div style={{ fontFamily: SANS, fontStyle: "italic", fontWeight: 900, fontSize: Math.min(70, rowH * 0.36), color: "#fff", lineHeight: 1.05, textShadow: "0 6px 24px rgba(0,0,0,.35)" }}>{it.t}</div>
                  {it.sub && <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 32, color: "rgba(255,255,255,.85)", marginTop: 6 }}>{it.sub}</div>}
                </div>
              </div>
            );
          })}
        </AbsoluteFill>
      );
    }
    case "pantalla": {
      const y = e.arriba ? 300 : 1180;
      return (
        <AbsoluteFill style={{ background: "#000" }}>
          <Plano m={e.media} t={t} dur={e.dur} />
          <AbsoluteFill style={{ background: e.arriba ? "linear-gradient(180deg, rgba(0,0,0,.72) 0%, rgba(0,0,0,.25) 38%, transparent 60%)" : "linear-gradient(0deg, rgba(0,0,0,.8) 0%, rgba(0,0,0,.35) 38%, transparent 62%)" }} />
          <div style={{ position: "absolute", top: y, left: 60, right: 60 }}>
            {e.sup && <Sup text={e.sup} t={t} at={0.25} color={e.neon ? a1 : "#fff"} />}
            <Kinetic text={e.titulo} t={t} at={0.35} size={e.titulo.length > 22 ? 92 : 118} color={e.neon ? "#fff" : "#fff"} glow={e.neon ? a1 : undefined} />
            {e.sub && (
              <div style={{ marginTop: 22, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 40, color: "rgba(255,255,255,.92)", opacity: prog(t, 0.8), transform: `translateY(${(1 - prog(t, 0.8)) * 20}px)`, textShadow: "0 4px 20px rgba(0,0,0,.6)" }}>{e.sub}</div>
            )}
          </div>
        </AbsoluteFill>
      );
    }
    case "polaroids": {
      const n = e.fotos.length;
      const layouts: number[][][] = [
        [[540, 1080, -3]],
        [[360, 980, -7], [720, 1260, 6]],
        [[330, 900, -8], [760, 1020, 7], [520, 1380, -3]],
        [[310, 860, -8], [770, 900, 7], [330, 1380, 5], [760, 1420, -6]],
      ];
      const L = layouts[Math.min(4, n) - 1];
      const w = n === 1 ? 640 : n === 2 ? 500 : 420;
      return (
        <AbsoluteFill>
          <Formas t={t} bg={bg} a1={a1} a2={a2} seed={idx + 11} />
          {e.fotos.slice(0, 4).map((f, i) => (
            <Polaroid key={f} foto={f} t={t} at={0.15 + i * 0.28} x={L[i][0]} y={L[i][1]} w={w} rot={L[i][2]} from={[[-1100, 0], [1100, 0], [0, 1500], [0, -1500]][i % 4] as [number, number]} />
          ))}
          <div style={{ position: "absolute", top: 250, left: 60, right: 60 }}>
            {e.sup && <Sup text={e.sup} t={t} at={0.1} color="#fff" />}
            <Kinetic text={e.titulo} t={t} at={0.2} size={e.titulo.length > 24 ? 80 : 100} />
            {e.sub && <div style={{ marginTop: 14, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 38, color: "rgba(255,255,255,.92)", opacity: prog(t, 0.7) }}>{e.sub}</div>}
          </div>
        </AbsoluteFill>
      );
    }
    case "cierre": {
      return (
        <AbsoluteFill>
          <Formas t={t} bg={bg} a1={a1} a2={a2} seed={idx + 13} />
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 70 }}>
            {e.lineas.map((l, i) => (
              <div key={i} style={{ marginBottom: 6 }}>
                <Kinetic text={l} t={t} at={0.2 + i * 0.35} size={i === 0 ? 150 : 92} font={i === 0 ? SERIF : SANS} weight={i === 0 ? 600 : 900} glow={i === 0 ? a1 : undefined} />
              </div>
            ))}
            <div style={{ marginTop: 30, fontFamily: SANS, fontWeight: 600, fontSize: 42, color: "#fff", opacity: prog(t, 1.0), textAlign: "center" }}>{e.sub}</div>
            <div style={{ marginTop: 60, display: "flex", alignItems: "center", gap: 18, padding: "18px 38px", borderRadius: 60, border: "3px solid rgba(255,255,255,.85)", opacity: prog(t, 1.3), transform: `scale(${0.8 + 0.2 * spr(t, 1.3)})` }}>
              <InstagramGlyph size={48} color="#fff" />
              <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, color: "#fff" }}>{cfg.handle}</div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      );
    }
  }
};

// Entrada de cada escena: empujes alternados con motion blur, zoom o círculo.
const Entrada: React.FC<{ idx: number; children: React.ReactNode }> = ({ idx, children }) => {
  const t = useT();
  if (idx === 0) return <AbsoluteFill>{children}</AbsoluteFill>;
  const f = (tt: number) => prog(tt, 0, OV + 0.05);
  const p = f(t);
  const v = vel(f, t, 2.2);
  const kind = idx % 4;
  let style: React.CSSProperties = {};
  if (kind === 1) style = { transform: `translateY(${(1 - p) * 1920}px)`, filter: mb("y", v) };
  else if (kind === 2) style = { transform: `translateX(${(1 - p) * 1080}px)`, filter: mb("x", v) };
  else if (kind === 3) style = { transform: `scale(${1.6 - 0.6 * p}) rotate(${(1 - p) * 8}deg)`, opacity: Math.min(1, p * 1.8), filter: v > 0.05 ? `blur(${v * 18}px)` : "none" };
  else style = { clipPath: `circle(${p * 120}% at 50% 50%)` };
  return <AbsoluteFill style={{ ...style, overflow: "hidden" }}>{children}</AbsoluteFill>;
};

// Efectos encima de todo: destello en cada corte, luces que pasan, grano y viñeta.
const Fx: React.FC<{ cuts: number[]; a1: string; total: number }> = ({ cuts, a1, total }) => {
  const t = useT();
  const flash = Math.max(0, ...cuts.map((c) => (t >= c + OV * 0.6 && t < c + OV + 0.3 ? 1 - (t - c - OV * 0.6) / (0.3 + OV * 0.4) : 0)));
  const leakX = ((t * 260) % 2400) - 600;
  const fade = interpolate(t, [total - 0.5, total], [0, 1], clamp);
  return (
    <>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 380px 900px at ${leakX}px 700px, ${a1}55, transparent 70%)`, mixBlendMode: "screen", pointerEvents: "none" }} />
      <AbsoluteFill style={{ background: "#fff", opacity: flash * 0.28, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.42) 100%)" }} />
      <AbsoluteFill style={{ opacity: 0.08, mixBlendMode: "overlay" }}>
        <svg width={1080} height={1920}>
          <filter id="grano">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(t * FPS) % 50} />
          </filter>
          <rect width={1080} height={1920} filter="url(#grano)" />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </>
  );
};

/* ───────────── Sonido: solo efectos suaves ───────────── */
type Ev = { at: number; sfx: string; vol: number };
const sonidos = (cfg: RecapConfig, items: ReturnType<typeof planRecap>["items"]): Ev[] => {
  const ev: Ev[] = [];
  for (const { e, from, i } of items) {
    if (i > 0) ev.push({ at: from - 0.05, sfx: "whoosh", vol: 0.7 });
    if (e.tipo === "intro") ev.push({ at: 0.3, sfx: "brillo", vol: 0.8 }, { at: 0.4, sfx: "sub", vol: 0.6 });
    if (e.tipo === "palabra") ev.push({ at: from + 0.45, sfx: "impacto", vol: 0.5 });
    if (e.tipo === "numero") ev.push({ at: from + 0.3, sfx: "riser", vol: 0.35 }, { at: from + 1.5, sfx: "ding", vol: 0.55 });
    if (e.tipo === "mosaico") ev.push({ at: from + 0.1, sfx: "obturador", vol: 0.5 }, { at: from + 0.45, sfx: "obturador", vol: 0.4 }, { at: from + 1.15, sfx: "pop", vol: 0.5 });
    if (e.tipo === "top") e.items.forEach((_, k) => ev.push({ at: from + 0.55 + k * 0.32, sfx: "swoosh", vol: 0.45 }));
    if (e.tipo === "polaroids") e.fotos.slice(0, 4).forEach((_, k) => ev.push({ at: from + 0.3 + k * 0.28, sfx: "obturador", vol: 0.45 }));
    if (e.tipo === "pantalla") ev.push({ at: from + 0.35, sfx: "pop", vol: 0.35 });
    if (e.tipo === "cierre") ev.push({ at: from + 0.2, sfx: "brillo", vol: 0.7 });
  }
  const k = cfg.sfxScale ?? 0.3;
  return ev.map((x) => ({ ...x, vol: x.vol * k }));
};

export const Recap: React.FC<{ cfg: RecapConfig }> = ({ cfg }) => {
  const { fps } = useVideoConfig();
  const { items, total } = planRecap(cfg);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <MotionBlurDefs />
      {items.map(({ e, from, i }) => (
        <Sequence key={i} from={Math.round(from * fps)} durationInFrames={Math.round(e.dur * fps)}>
          <Entrada idx={i}>
            <EscenaView e={e} cfg={cfg} idx={i} />
          </Entrada>
        </Sequence>
      ))}
      <Fx cuts={items.slice(1).map((x) => x.from)} a1={cfg.acento} total={total} />
      {sonidos(cfg, items).map((s, k) => (
        <Sequence key={`a${k}`} from={Math.max(0, Math.round(s.at * fps))} durationInFrames={Math.round(3 * fps)} layout="none">
          <Audio src={staticFile(`sfx2/${s.sfx}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
