import { Segment } from "../../lib/timeline";
import { ReelConfig } from "../engine/types";
import { dicBase } from "./dic-comun";

// Hilos tensores: así es la consulta de evaluación.
const RAW_SEGMENTS: Segment[] = [
  { start: 7.22, end: 11.27, text: "¿Estás pensando en hilos tensores? Así es la consulta de evaluación." },
  { start: 17.62, end: 22.9, text: "Miro tu piel, el grado de flacidez y qué es lo que a vos te molesta." },
  { start: 28.73, end: 32.61, text: "Si los hilos son para vos, te explico cómo sería y qué esperar." },
  { start: 39.57, end: 44.51, text: "Si no lo son, te lo explico y vemos qué otra opción tiene sentido para vos." },
  { start: 49.62, end: 52.78, text: "Sin presión: la idea es que salgas sabiendo qué necesitás." },
];

// KEEP: 6 tramos, 19.87s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [7.167, 11.333],
  [17.567, 18.633],
  [18.833, 21.467],
  [28.667, 32.667],
  [39.533, 44.600],
  [49.900, 52.833],
];

export const dic4e95: ReelConfig = {
  ...dicBase,
  id: "Dic4E95",
  title: "dra-hilos-tensores-consulta-de-evaluacion",
  dir: "dic-4E95",
  face: { x: 0.5, y: 0.25 },
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["hilos", "tensores", "evaluación", "piel", "flacidez", "molesta", "esperar", "opción", "presión", "necesitás"],
  hook: { eyebrow: "Hilos tensores", parts: ["Así es la ", { em: "consulta" }], to: { word: "evaluación", offset: 0.5 } },
  callouts: [
    {
      kind: "list",
      at: { word: "piel" },
      title: ["Lo que ", { em: "evalúo" }],
      items: [
        { text: "Tu piel", at: { word: "piel" } },
        { text: "El grado de flacidez", at: { word: "flacidez" } },
        { text: "Lo que te molesta", at: { word: "molesta" } },
      ],
    },
    { kind: "stamp", at: { word: "esperar" }, to: { word: "esperar", offset: 1.1 }, text: "Si son para vos", icon: "check" },
    { kind: "card", at: { word: "opción" }, eyebrow: "Si no lo son", parts: ["Vemos otra ", { em: "opción" }] },
    { kind: "big", at: { word: "presión" }, parts: ["Sin ", { em: "presión" }] },
  ],
  cta: { at: { word: "necesitás" }, kicker: "Consulta de evaluación", button: "ESCRIBIME" },
  end: { parts: ["Salí sabiendo ", { em: "qué necesitás" }, "."] },
};
