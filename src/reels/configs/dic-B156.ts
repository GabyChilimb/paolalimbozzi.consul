import { Segment } from "../../lib/timeline";
import { ReelConfig } from "../engine/types";
import { dicBase } from "./dic-comun";

// Complicaciones: lo que aprendí en una clínica de Brasil (parte 1).
const RAW_SEGMENTS: Segment[] = [
  { start: 2.1, end: 6.5, text: "Visité una clínica en Brasil que recibe más de 500 complicaciones al año." },
  { start: 7.43, end: 8.82, text: "Hablamos sobre estos temas." },
  { start: 163.8, end: 171.94, text: "Uno: ETIP, edema tardío, intermitente, persistente, que es una hinchazón que aparece en el tiempo y persiste." },
  { start: 181.39, end: 187.46, text: "Dos: oclusión vascular. Es cuando un bolo, una pelotita de ácido hialurónico o de algún bioestimulador," },
  { start: 187.89, end: 194.91, text: "queda adentro de un vaso, que puede ser una vena o arteria, y lo ocluye. De esa manera la circulación no puede pasar." },
  { start: 206.29, end: 207.39, text: "Tres: ceguera." },
  { start: 207.86, end: 210.06, text: "Pérdida de la visión de uno o ambos ojos." },
  { start: 241.51, end: 242.97, text: "Cuatro: necrosis." },
  { start: 243.18, end: 254.88, text: "Es cuando el tejido muere, pierde su vitalidad, su oxigenación y la circulación. Y eso hay que sacarlo y hacer todo un tratamiento para poder reconstruir esa piel." },
  { start: 263.62, end: 267.0, text: "Y cinco: infecciones, que van desde leves a graves." },
  { start: 272.77, end: 274.72, text: "En la próxima parte te cuento los otros cinco." },
  { start: 316.41, end: 323.67, text: "Si te pasa o conocés a alguien, como referente, te espero con las últimas actualizaciones en complicaciones." },
];

// KEEP: 12 tramos, 57.43s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [2.033, 6.600],
  [7.367, 8.900],
  [164.400, 168.133],
  [168.233, 172.033],
  [181.333, 187.533],
  [187.833, 194.967],
  [206.233, 207.500],
  [207.800, 210.367],
  [241.533, 254.967],
  [263.533, 267.167],
  [272.700, 274.967],
  [316.433, 323.733],
];

export const dicb156: ReelConfig = {
  ...dicBase,
  id: "DicB156",
  title: "dra-complicaciones-clinica-de-brasil-parte-1",
  dir: "dic-B156",
  face: { x: 0.5, y: 0.25 },
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["Brasil", "500", "complicaciones", "ETIP", "edema", "hinchazón", "oclusión", "vascular", "vaso", "circulación", "ceguera", "visión", "necrosis", "tejido", "infecciones", "graves", "referente", "actualizaciones"],
  hook: { eyebrow: "Complicaciones", parts: ["Lo que vi en una clínica de ", { em: "Brasil" }], to: { word: "temas", offset: 0.4 } },
  callouts: [
    { kind: "number", at: { word: "500" }, value: "+500", label: "complicaciones por año" },
    { kind: "card", at: { word: "ETIP" }, eyebrow: "1 · ETIP", parts: ["Edema tardío, ", { em: "intermitente y persistente" }] },
    { kind: "card", at: { word: "oclusión" }, eyebrow: "2", parts: ["Oclusión ", { em: "vascular" }] },
    { kind: "card", at: { word: "ceguera" }, eyebrow: "3", parts: [{ em: "Ceguera" }] },
    { kind: "card", at: { word: "necrosis" }, eyebrow: "4", parts: [{ em: "Necrosis" }] },
    { kind: "card", at: { word: "infecciones" }, eyebrow: "5", parts: [{ em: "Infecciones" }, " leves a graves"] },
  ],
  cta: { at: { word: "referente" }, kicker: "Complicaciones", button: "ESCRIBIME" },
  end: { parts: ["Parte 2: ", { em: "las otras cinco" }, "."] },
};
