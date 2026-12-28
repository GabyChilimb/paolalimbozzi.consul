import { Segment } from "../../lib/timeline";
import { ReelConfig } from "../engine/types";
import { dicBase } from "./dic-comun";

// Doom e Iron Man (1): cuando los universos chocan… en la piel pasa algo parecido.
const RAW_SEGMENTS: Segment[] = [
  { start: 24.88, end: 26.78, text: "En Avengers: Doomsday," },
  { start: 29.95, end: 31.87, text: "cuando los universos chocan," },
  { start: 33.18, end: 35.05, text: "el caos es inevitable." },
  { start: 38.69, end: 40.55, text: "En la piel pasa algo parecido:" },
  { start: 44.86, end: 48.72, text: "estrés, sol, hormonas, y el colágeno se pierde." },
  { start: 52.87, end: 56.4, text: "Distintas capas tirando para lados distintos." },
  { start: 84.65, end: 88.23, text: "Doom quiere reescribir la realidad a la fuerza." },
  { start: 92.29, end: 95.75, text: "En medicina estética, forzar nunca sale bien." },
  { start: 99.12, end: 102.1, text: "Acá no usamos cañones para destruir nada." },
  { start: 124.86, end: 132.92, text: "Usamos diagnóstico, bioestimulación, regeneración y dosis exactas para mejorar la calidad de piel." },
  { start: 140.59, end: 144.54, text: "El objetivo no es ser otra persona en otro universo," },
  { start: 167.9, end: 171.4, text: "es que tu versión actual sea vos, pero mejor." },
  { start: 181.81, end: 184.33, text: "Guardá este reel y pedí tu evaluación." },
];

// KEEP: 15 tramos, 45.07s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [24.833, 26.867],
  [29.867, 31.800],
  [33.133, 34.933],
  [38.633, 40.633],
  [44.800, 48.833],
  [52.800, 56.500],
  [84.600, 88.333],
  [92.200, 96.133],
  [99.033, 102.467],
  [124.800, 133.000],
  [140.533, 144.467],
  [167.900, 170.700],
  [170.767, 171.467],
  [181.733, 182.967],
  [183.133, 184.433],
];

export const dicdoom230a: ReelConfig = {
  ...dicBase,
  id: "DicDoom230A",
  title: "dra-doom-cuando-los-universos-chocan",
  dir: "dic-doom-230A",
  face: { x: 0.5, y: 0.25 },
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["Doomsday", "universos", "caos", "piel", "estrés", "sol", "hormonas", "colágeno", "capas", "fuerza", "forzar", "cañones", "diagnóstico", "bioestimulación", "regeneración", "exactas", "universo", "mejor", "evaluación"],
  hook: { eyebrow: "Avengers: Doomsday", parts: ["Cuando los universos ", { em: "chocan" }], to: { word: "inevitable", offset: 0.4 } },
  callouts: [
    {
      kind: "list",
      at: { word: "estrés" },
      title: ["En tu ", { em: "piel" }],
      items: [
        { text: "Estrés", at: { word: "estrés" } },
        { text: "Sol", at: { word: "sol" } },
        { text: "Hormonas", at: { word: "hormonas" } },
        { text: "Pérdida de colágeno", at: { word: "colágeno" } },
      ],
    },
    { kind: "stamp", at: { word: "forzar" }, text: "Forzar nunca sale bien", icon: "cross" },
    {
      kind: "list",
      at: { word: "diagnóstico" },
      title: ["Lo que ", { em: "usamos" }],
      items: [
        { text: "Diagnóstico", at: { word: "diagnóstico" } },
        { text: "Bioestimulación", at: { word: "bioestimulación" } },
        { text: "Regeneración", at: { word: "regeneración" } },
        { text: "Dosis exactas", at: { word: "exactas" } },
      ],
    },
    { kind: "big", at: { word: "actual" }, parts: ["Vos, ", { em: "pero mejor" }] },
  ],
  cta: { at: { word: "guardá" }, kicker: "Pedí tu evaluación", button: "GUARDALO" },
  end: { parts: ["Tu mejor ", { em: "versión" }, "."] },
};
