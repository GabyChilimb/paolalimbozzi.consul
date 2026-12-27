import { Segment } from "../../lib/timeline";
import { ReelConfig } from "../engine/types";
import { dicBase } from "./dic-comun";

// Celulitis: qué hacemos en la consulta, paso a paso.
const RAW_SEGMENTS: Segment[] = [
  { start: 26.65, end: 30.4, text: "¿Qué hacemos en la consulta cuando venís por celulitis?" },
  { start: 43.21, end: 49.27, text: "Número 1: evaluación. Veo qué tipo de celulitis tenés, en qué zona y qué grado." },
  { start: 82.51, end: 87.54, text: "Número 2: elección del tratamiento. Según la evaluación, vemos qué hacer," },
  { start: 113.01, end: 119.35, text: "desde lipolíticos, mesoterapia, subcisión, tecnología y combinación de todos esos tratamientos." },
  { start: 127.98, end: 134.96, text: "Frecuencia de sesiones: vamos a ir armando el plan y, dependiendo de eso, pueden ser entre 3, 6 o 10 sesiones." },
  { start: 160.61, end: 165.45, text: "No es lo mismo la celulitis de tu amiga: este es el tratamiento que vos necesitás." },
];

// KEEP: 6 tramos, 33.00s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [27.133, 30.467],
  [43.267, 49.333],
  [82.467, 87.633],
  [112.933, 119.433],
  [127.933, 135.033],
  [160.700, 165.533],
];

export const dicccc5: ReelConfig = {
  ...dicBase,
  id: "DicCCC5",
  title: "dra-celulitis-la-consulta-paso-a-paso",
  dir: "dic-CCC5",
  face: { x: 0.5, y: 0.25 },
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["consulta", "celulitis", "evaluación", "zona", "grado", "tratamiento", "lipolíticos", "mesoterapia", "subcisión", "tecnología", "combinación", "sesiones", "plan", "amiga", "necesitás"],
  hook: { eyebrow: "Celulitis", parts: ["La consulta, ", { em: "paso a paso" }], to: { word: "celulitis", offset: 0.5 } },
  callouts: [
    { kind: "card", at: { word: "evaluación" }, eyebrow: "Paso 1", parts: [{ em: "Evaluación" }], sub: "Tipo · zona · grado" },
    { kind: "card", at: { word: "elección" }, eyebrow: "Paso 2", parts: ["Elección del ", { em: "tratamiento" }] },
    {
      kind: "list",
      at: { word: "lipolíticos" },
      title: ["Opciones"],
      items: [
        { text: "Lipolíticos", at: { word: "lipolíticos" } },
        { text: "Mesoterapia", at: { word: "mesoterapia" } },
        { text: "Subcisión", at: { word: "subcisión" } },
        { text: "Tecnología", at: { word: "tecnología" } },
      ],
    },
    { kind: "number", at: { word: "sesiones" }, value: "3 a 10", label: "sesiones según tu plan" },
    { kind: "big", at: { word: "amiga" }, parts: ["Tu celulitis ", { em: "no es la de tu amiga" }] },
  ],
  end: { parts: ["Un tratamiento ", { em: "para vos" }, "."] },
};
