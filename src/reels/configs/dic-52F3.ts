import { Segment } from "../../lib/timeline";
import { ReelConfig } from "../engine/types";
import { dicBase } from "./dic-comun";

// Celulitis: mitos y verdades.
const RAW_SEGMENTS: Segment[] = [
  { start: 1.88, end: 5.86, text: "Mito: la celulitis es solo cuestión de peso." },
  { start: 28.28, end: 34.96, text: "Mentira. Hay mujeres muy delgadas que también tienen celulitis: influyen las hormonas, la genética y la circulación." },
  { start: 37.23, end: 38.88, text: "Mito: con una crema se va." },
  { start: 96.0, end: 99.55, text: "Mentira. Las cremas cuidan la piel, pero solas no la eliminan." },
  { start: 136.05, end: 136.64, text: "Mito:" },
  { start: 137.15, end: 138.2, text: "no tiene solución." },
  { start: 198.14, end: 201.78, text: "Mentira. Se puede mejorar mucho con tratamiento y constancia." },
  { start: 246.84, end: 250.67, text: "Antes de gastar en algo que no sirve, conviene saber qué celulitis tenés." },
];

// KEEP: 8 tramos, 26.20s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [1.833, 5.933],
  [28.200, 35.067],
  [37.167, 38.967],
  [95.933, 99.633],
  [135.967, 136.733],
  [137.067, 138.267],
  [198.100, 201.867],
  [246.767, 250.767],
];

export const dic52f3: ReelConfig = {
  ...dicBase,
  id: "Dic52F3",
  title: "dra-celulitis-mitos-y-verdades",
  dir: "dic-52F3",
  face: { x: 0.5, y: 0.3 },
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["mito", "mentira", "peso", "delgadas", "hormonas", "genética", "circulación", "crema", "cremas", "solas", "solución", "tratamiento", "constancia", "celulitis"],
  hook: { eyebrow: "Celulitis", parts: ["¿Mito o ", { em: "verdad" }, "?"], to: { word: "peso", offset: 0.6 } },
  callouts: [
    { kind: "stamp", at: { word: "mentira" }, text: "Mentira", icon: "cross" },
    {
      kind: "list",
      at: { word: "hormonas" },
      title: ["Lo que ", { em: "influye" }],
      items: [
        { text: "Hormonas", at: { word: "hormonas" } },
        { text: "Genética", at: { word: "genética" } },
        { text: "Circulación", at: { word: "circulación" } },
      ],
    },
    { kind: "card", at: { word: "crema", after: 8 }, eyebrow: "Mito", parts: ["Con una ", { em: "crema" }, " se va"] },
    { kind: "stamp", at: { word: "cremas" }, text: "Mentira", icon: "cross" },
    { kind: "card", at: { word: "solución" }, eyebrow: "Mito", parts: ["No tiene ", { em: "solución" }] },
    { kind: "big", at: { word: "tratamiento" }, parts: ["Tratamiento + ", { em: "constancia" }] },
  ],
  cta: { at: { word: "gastar" }, kicker: "¿Qué celulitis tenés?", button: "CONSULTÁ" },
  end: { parts: ["Primero, saber ", { em: "qué celulitis tenés" }, "."] },
};
