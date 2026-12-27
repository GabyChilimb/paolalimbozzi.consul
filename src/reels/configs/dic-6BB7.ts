import { Segment } from "../../lib/timeline";
import { ReelConfig } from "../engine/types";
import { dicBase } from "./dic-comun";

// Papada: no existe un único tratamiento, depende de qué la causa.
const RAW_SEGMENTS: Segment[] = [
  { start: 27.47, end: 33.05, text: "Para la papada no existe un único tratamiento: depende de qué la está causando." },
  { start: 42.75, end: 53.98, text: "Si es grasa localizada, podemos colocar lipolíticos como fosfatidilcolina, mesoterapia como Booster Shape y, según evaluación, podemos utilizar MELA y endoláser." },
  { start: 57.14, end: 63.92, text: "Si es flacidez, podemos utilizar bioestimuladores que generan colágeno y elastina para mejorar la tensión de la piel," },
  { start: 64.28, end: 71.78, text: "aparatología como el LP-HIFU, por ejemplo, que mediante calor va a generar tensión, y si no, endoláser." },
  { start: 74.2, end: 77.53, text: "Y si es una combinación, combinación de todos los tratamientos." },
  { start: 86.54, end: 90.59, text: "Y hay papadas muy marcadas que pueden necesitar otro abordaje." },
  { start: 94.48, end: 98.78, text: "Por eso siempre evalúo primero, antes de indicar cualquier tratamiento." },
  { start: 104.95, end: 110.05, text: "Y lo peor que podés hacer es elegir un tratamiento porque le funcionó a tu amiga." },
  { start: 115.2, end: 118.53, text: "Si no sabés cuál es tu caso, escribime y lo vemos en una consulta." },
];

// KEEP: 9 tramos, 51.57s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [27.667, 33.133],
  [42.700, 54.067],
  [57.067, 64.033],
  [64.233, 71.367],
  [74.333, 77.600],
  [86.467, 90.667],
  [94.433, 98.867],
  [104.900, 110.133],
  [115.133, 118.633],
];

export const dic6bb7: ReelConfig = {
  ...dicBase,
  id: "Dic6BB7",
  title: "dra-papada-no-hay-un-unico-tratamiento",
  dir: "dic-6BB7",
  face: { x: 0.5, y: 0.25 },
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["papada", "único", "causando", "grasa", "lipolíticos", "endoláser", "flacidez", "bioestimuladores", "colágeno", "elastina", "LP-HIFU", "calor", "combinación", "marcadas", "evalúo", "amiga", "escribime", "consulta"],
  hook: { eyebrow: "Papada", parts: ["No hay un ", { em: "único" }, " tratamiento"], to: { word: "causando", offset: 0.5 } },
  callouts: [
    {
      kind: "list",
      at: { word: "grasa" },
      title: ["Si es ", { em: "grasa localizada" }],
      items: [
        { text: "Lipolíticos", at: { word: "lipolíticos" } },
        { text: "Mesoterapia", at: { word: "mesoterapia" } },
        { text: "MELA / endoláser", at: { word: "endoláser" } },
      ],
    },
    {
      kind: "list",
      at: { word: "flacidez" },
      title: ["Si es ", { em: "flacidez" }],
      items: [
        { text: "Bioestimuladores", at: { word: "bioestimuladores" } },
        { text: "LP-HIFU", at: { word: "aparatología" } },
        { text: "Endoláser", at: { word: "endoláser", after: 66 } },
      ],
    },
    { kind: "card", at: { word: "combinación" }, eyebrow: "Si es una combinación", parts: ["Combinamos ", { em: "tratamientos" }] },
    { kind: "big", at: { word: "evalúo" }, parts: ["Siempre ", { em: "evalúo primero" }] },
    { kind: "stamp", at: { word: "amiga" }, text: "Lo que le sirvió a tu amiga", icon: "cross" },
  ],
  cta: { at: { word: "escribime" }, kicker: "¿Cuál es tu caso?", button: "ESCRIBIME" },
  end: { parts: ["Cada papada ", { em: "es distinta" }, "."] },
};
