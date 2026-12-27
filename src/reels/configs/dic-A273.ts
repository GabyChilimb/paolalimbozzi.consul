import { Segment } from "../../lib/timeline";
import { ReelConfig } from "../engine/types";
import { dicBase } from "./dic-comun";

// Hilos tensores: qué pasa después de la aplicación.
const RAW_SEGMENTS: Segment[] = [
  { start: 17.22, end: 18.76, text: "No salís con la cara perfecta." },
  { start: 19.21, end: 21.82, text: "Esto es lo que pasa después de la aplicación de hilos." },
  { start: 30.91, end: 38.21, text: "Los primeros días puede haber un poco de edema o hinchazón, algunos hematomas o moretones y sensación de tirantez." },
  { start: 43.12, end: 47.49, text: "Es normal y va disminuyendo a medida que pasan los días." },
  { start: 147.73, end: 151.29, text: "Durante 48 a 72 horas debés cuidarte:" },
  { start: 151.63, end: 154.71, text: "no tomar sol o utilizar mucho protector solar." },
  { start: 155.23, end: 158.39, text: "Luego, duchas calientes o sauna: no está permitido." },
  { start: 165.01, end: 169.43, text: "El resultado se va viendo de manera progresiva a medida que van pasando los días." },
  { start: 173.5, end: 175.86, text: "Prefiero que lo sepas antes y no te asustes después." },
];

// KEEP: 9 tramos, 32.77s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [17.167, 18.833],
  [19.133, 21.900],
  [30.867, 38.300],
  [43.333, 46.867],
  [147.667, 151.367],
  [151.567, 154.800],
  [155.167, 158.633],
  [165.033, 169.533],
  [173.467, 175.933],
];

export const dica273: ReelConfig = {
  ...dicBase,
  id: "DicA273",
  title: "dra-hilos-tensores-que-pasa-despues",
  dir: "dic-A273",
  face: { x: 0.5, y: 0.25 },
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["perfecta", "hilos", "edema", "hinchazón", "hematomas", "moretones", "tirantez", "normal", "horas", "sol", "protector", "duchas", "sauna", "progresiva", "asustes"],
  hook: { eyebrow: "Hilos tensores", parts: ["No salís con la cara ", { em: "perfecta" }], to: { word: "hilos", offset: 0.5 } },
  callouts: [
    {
      kind: "list",
      at: { word: "edema" },
      title: ["Los primeros ", { em: "días" }],
      items: [
        { text: "Edema o hinchazón", at: { word: "edema" } },
        { text: "Algún hematoma", at: { word: "hematomas" } },
        { text: "Sensación de tirantez", at: { word: "tirantez" } },
      ],
    },
    { kind: "stamp", at: { word: "normal" }, text: "Es normal", icon: "check" },
    { kind: "number", at: { word: "horas" }, value: "48–72", label: "horas de cuidados" },
    {
      kind: "list",
      at: { word: "sol" },
      title: ["Cuidados"],
      items: [
        { text: "Nada de sol", at: { word: "sol" } },
        { text: "Mucho protector solar", at: { word: "protector" } },
        { text: "Sin duchas calientes ni sauna", at: { word: "duchas" } },
      ],
    },
    { kind: "big", at: { word: "progresiva" }, parts: ["Resultado ", { em: "progresivo" }] },
  ],
  end: { parts: ["Mejor saberlo ", { em: "antes" }, "."] },
};
