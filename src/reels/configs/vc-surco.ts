import { Segment } from "../../lib/timeline";
import { HANDLE } from "../handles";
import { ReelConfig } from "../engine/types";
import { consulA, consulB, versionB } from "./version-b";

// Video cara — "Perseguir un surco es el peor error": vectores en vez de relleno.
const RAW_SEGMENTS: Segment[] = [
  { start: 1.32, end: 6.64, text: "Si tu médico te coloca relleno de ácido hialurónico directamente acá," },
  { start: 6.64, end: 10.26, text: "acá, te está generando más peso en la cara." },
  { start: 10.26, end: 16.52, text: "Te muestro en mi rostro por qué perseguir un surco es el peor error en la estética." },
  { start: 16.52, end: 22.0, text: "Si yo coloco producto todo por acá abajo, en el surco nasogeniano," },
  { start: 22.0, end: 26.0, text: "el rostro gana volumen hacia adelante y se ve pesado." },
  { start: 26.0, end: 29.91, text: "Pero si repongo estructuras perdidas como el temporal" },
  { start: 29.91, end: 31.66, text: "y el pómulo," },
  { start: 31.66, end: 35.87, text: "van a ver que se tracciona y, de hecho, suaviza." },
  { start: 35.87, end: 39.52, text: "Tampoco vamos a volver a los 20 años, seamos coherentes." },
  { start: 39.52, end: 44.2, text: "Sin embargo, la arquitectura médica trabaja por vectores de elevación," },
  { start: 44.2, end: 47.41, text: "de tracción, no rellenando grietas." },
  { start: 47.41, end: 51.5, text: "Arquitectura facial antes que jeringas al azar." },
  { start: 51.5, end: 54.37, text: "¿Vos entendías cómo funcionaba este vector?" },
];

// KEEP: 13 tramos, 47.57s · pausas internas recortadas (tools/pausas.py) · perfil de voz "ruidosa"
const KEEP: [number, number][] = [
  [1.267, 6.500],
  [7.433, 8.033],
  [8.267, 10.033],
  [10.667, 16.200],
  [16.867, 25.700],
  [26.100, 31.567],
  [31.767, 32.833],
  [33.167, 34.200],
  [34.333, 35.733],
  [36.033, 39.233],
  [39.767, 47.400],
  [48.033, 51.300],
  [51.733, 54.267],
];

export const vcSurco: ReelConfig = {
  id: "VcSurco",
  title: "dra-perseguir-un-surco",
  dir: "vc-surco",
  ...consulA,
  face: { x: 0.5, y: 0.4 },
  zones: { hook: 1120, top: 140 },
  handle: HANDLE.consul,
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["relleno", "peso", "surco", "error", "nasogeniano,", "pesado.", "temporal", "pómulo,", "suaviza.", "vectores", "tracción,", "Arquitectura"],
  hook: { eyebrow: "Surco nasogeniano", parts: ["¿Relleno ", { em: "en el surco" }, "?"], to: { word: "cara.", offset: 0.3 } },
  callouts: [
    { kind: "big", at: { word: "peor" }, parts: ["El ", { em: "peor error" }, " en estética"] },
    { kind: "versus", at: { word: "coloco" }, rightAt: { word: "repongo" }, left: "Rellenar el surco", right: "Reponer estructura", good: "right" },
    {
      kind: "list",
      at: { word: "estructuras" },
      title: [{ em: "Reponer" }],
      items: [
        { text: "Temporal", at: { word: "temporal" } },
        { text: "Pómulo", at: { word: "pómulo" } },
      ],
    },
    { kind: "stamp", at: { word: "suaviza" }, text: "Suaviza", icon: "check" },
    { kind: "card", at: { word: "vectores" }, eyebrow: "Arquitectura médica", parts: ["Vectores ", { em: "de elevación" }] },
    { kind: "big", at: { word: "Arquitectura", after: 47 }, parts: ["Arquitectura facial ", { em: "antes que jeringas" }] },
  ],
  cta: { at: { word: "entendías" }, kicker: "¿Lo sabías?", button: "CONTAME" },
  end: { parts: ["Estructura ", { em: "antes que relleno" }, "."] },
  music: { preset: "luminoso", seed: 87 },
};

export const vcSurcoB = versionB(vcSurco, { ...consulB, hookEyebrow: "Te muestro en mi cara", hookParts: ["Perseguir un surco: ", { em: "el peor error" }] });
