import { Segment } from "../../lib/timeline";
import { HANDLE } from "../handles";
import { ReelConfig } from "../engine/types";
import { consulA, consulB, versionB } from "./version-b";

// Video cara — "Cuello y mandíbula flácidos" después de bajar de peso.
const RAW_SEGMENTS: Segment[] = [
  { start: 2.09, end: 10.28, text: "La balanza te marca tu peso ideal, pero el cuello y la mandíbula te quedaron flácidos. Mirá por qué pasa esto." },
  { start: 10.28, end: 17.34, text: "Es la zona que más sufre el descenso de peso y que ninguna rutina de gimnasio puede tonificar:" },
  { start: 17.34, end: 22.7, text: "el músculo platisma del cuello, que no se hipertrofia levantando pesas," },
  { start: 22.7, end: 27.17, text: "y la piel de esta zona es tres veces más fina que el resto del cuerpo." },
  { start: 27.17, end: 31.79, text: "Cuando se va la grasa subcutánea, la piel queda suelta y desdibujada." },
  { start: 31.79, end: 36.73, text: "Acá no van rellenos, porque harían que el cuello se vea más ancho." },
  { start: 36.73, end: 40.78, text: "El abordaje de elección es la tecnología médica focalizada." },
  { start: 40.78, end: 44.91, text: "Compactamos la fascia profunda, densificamos la piel fina" },
  { start: 44.91, end: 51.27, text: "para volver a marcar el ángulo entre la mandíbula y el cuello de forma limpia y nítida." },
  { start: 51.27, end: 56.6, text: "Definir el cuello sin pasar por el quirófano es uno de los mayores avances médicos actuales." },
  { start: 56.6, end: 60.4, text: "¿Vos notás flacidez en esta zona?" },
];

// KEEP: 10 tramos, 53.53s · pausas internas recortadas (tools/pausas.py) · perfil de voz "ruidosa"
const KEEP: [number, number][] = [
  [2.067, 5.000],
  [5.200, 10.067],
  [10.633, 17.000],
  [17.900, 19.967],
  [20.233, 27.167],
  [27.367, 31.700],
  [32.333, 36.633],
  [36.867, 40.700],
  [40.900, 56.400],
  [56.800, 59.200],
];

export const vcCuello: ReelConfig = {
  id: "VcCuello",
  title: "dra-cuello-flacido-al-bajar-de-peso",
  dir: "vc-cuello",
  ...consulA,
  face: { x: 0.47, y: 0.44 },
  zones: { hook: 1120, top: 150 },
  handle: HANDLE.consul,
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["balanza", "flácidos.", "gimnasio", "platisma", "fina", "suelta", "rellenos,", "tecnología", "fascia", "ángulo", "quirófano", "flacidez"],
  hook: { eyebrow: "Bajaste de peso", parts: ["Cuello y mandíbula ", { em: "flácidos" }], to: { word: "esto.", offset: 0.3 } },
  callouts: [
    { kind: "card", at: { word: "gimnasio" }, eyebrow: "Ninguna rutina de gimnasio", parts: ["Tonifica el ", { em: "platisma" }] },
    { kind: "number", at: { word: "tres" }, value: "3×", label: "más fina que el resto del cuerpo" },
    { kind: "stamp", at: { word: "rellenos" }, text: "Sin rellenos", icon: "cross" },
    {
      kind: "list",
      at: { word: "abordaje" },
      title: [{ em: "El abordaje" }],
      items: [
        { text: "Tecnología focalizada", at: { word: "tecnología" } },
        { text: "Compactar la fascia", at: { word: "Compactamos" } },
        { text: "Densificar la piel", at: { word: "densificamos" } },
      ],
    },
    { kind: "big", at: { word: "ángulo" }, parts: ["Volver a marcar ", { em: "el ángulo" }] },
    { kind: "quote", at: { word: "quirófano" }, parts: ["Definir el cuello ", { em: "sin quirófano" }] },
  ],
  cta: { at: { word: "notás" }, kicker: "¿Notás flacidez?", button: "CONSULTAME" },
  end: { parts: ["Tecnología ", { em: "con criterio" }, "."] },
  music: { preset: "suave", seed: 83 },
};

export const vcCuelloB = versionB(vcCuello, { ...consulB, hookEyebrow: "Mirá por qué pasa", hookParts: ["La balanza bien, ", { em: "el cuello no" }] });
