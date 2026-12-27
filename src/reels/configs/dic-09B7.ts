import { Segment } from "../../lib/timeline";
import { ReelConfig } from "../engine/types";
import { dicBase } from "./dic-comun";

// Celulitis: la tenemos todas y se puede mejorar (toma buena de cada frase).
const RAW_SEGMENTS: Segment[] = [
  { start: 11.84, end: 15.39, text: "Llega el verano y volvés a elegir la ropa que tapa las piernas." },
  { start: 19.29, end: 20.34, text: "El short que no te ponés," },
  { start: 20.58, end: 22.33, text: "la pollera que queda en el placard," },
  { start: 25.71, end: 27.45, text: "el pareo que no te sacás en la pileta." },
  { start: 27.45, end: 28.98, text: "Lo escucho muchísimo." },
  { start: 53.28, end: 56.91, text: "Primero quiero decirte algo: la celulitis la tenemos todas." },
  { start: 60.68, end: 62.72, text: "Flacas, pero no... no es dejadez." },
  { start: 75.31, end: 80.53, text: "Tiene que ver con hormonas, circulación, genética, alimentación." },
  { start: 86.83, end: 88.68, text: "Y lo segundo es que se puede mejorar," },
  { start: 96.07, end: 97.46, text: "sin promesas mágicas," },
  { start: 97.78, end: 101.49, text: "pero con un tratamiento pensado para vos, para mejorarla." },
];

// KEEP: 10 tramos, 28.50s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [11.967, 15.467],
  [19.233, 20.433],
  [20.533, 22.333],
  [25.667, 29.067],
  [53.233, 56.967],
  [60.633, 62.800],
  [75.267, 80.633],
  [86.767, 88.767],
  [96.033, 97.533],
  [97.733, 101.567],
];

export const dic09b7: ReelConfig = {
  ...dicBase,
  id: "Dic09B7",
  title: "dra-celulitis-la-tenemos-todas",
  dir: "dic-09B7",
  face: { x: 0.5, y: 0.25 },
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["verano", "piernas", "short", "pollera", "pareo", "celulitis", "todas", "dejadez", "hormonas", "circulación", "genética", "alimentación", "mejorar", "mágicas", "vos"],
  hook: { eyebrow: "Celulitis", parts: ["¿Escondés tus ", { em: "piernas" }, " en verano?"], to: { word: "piernas", offset: 0.6 } },
  callouts: [
    {
      kind: "list",
      at: { word: "short" },
      title: ["Lo que ", { em: "evitás" }],
      items: [
        { text: "El short", at: { word: "short" } },
        { text: "La pollera", at: { word: "pollera" } },
        { text: "Sacarte el pareo", at: { word: "pareo" } },
      ],
    },
    { kind: "big", at: { word: "celulitis" }, parts: ["La tenemos ", { em: "todas" }] },
    { kind: "stamp", at: { word: "dejadez" }, text: "No es dejadez", icon: "cross" },
    {
      kind: "list",
      at: { word: "hormonas" },
      title: ["Tiene que ver con"],
      items: [
        { text: "Hormonas", at: { word: "hormonas" } },
        { text: "Circulación", at: { word: "circulación" } },
        { text: "Genética", at: { word: "genética" } },
        { text: "Alimentación", at: { word: "alimentación" } },
      ],
    },
    { kind: "card", at: { word: "mejorar" }, eyebrow: "Lo segundo", parts: ["Se puede ", { em: "mejorar" }] },
    { kind: "quote", at: { word: "tratamiento" }, parts: ["Sin promesas mágicas: ", { em: "un plan para vos" }] },
  ],
  end: { parts: ["La celulitis ", { em: "se puede mejorar" }, "."] },
};
