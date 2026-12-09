import { Segment } from "../../lib/timeline";
import { HANDLE } from "../handles";
import { ReelConfig } from "../engine/types";
import { consulA, consulB, versionB } from "./version-b";

// Video cara — "Fiestas de fin de año": el colágeno tarda 45–60 días.
const RAW_SEGMENTS: Segment[] = [
  { start: 1.6, end: 4.29, text: "Si tenés un casamiento," },
  { start: 4.29, end: 10.7, text: "una fiesta de fin de año o la graduación de tus hijos en noviembre o en diciembre, el momento exacto" },
  { start: 10.7, end: 13.12, text: "para empezar la consulta es hoy." },
  { start: 13.19, end: 19.9, text: "Error número uno de las fiestas de fin de año y eventos: acordarte de tu rostro dos semanas antes." },
  { start: 19.9, end: 25.12, text: "El colágeno no se fabrica de un día para el otro. El fibroblasto, que es la célula de la dermis," },
  { start: 25.12, end: 31.6, text: "tarda entre 45 y 60 días en sintetizar nuevas fibras de sostén ante un estímulo médico." },
  { start: 31.6, end: 36.52, text: "Si venís con dos meses de margen, podemos activar la tecnología," },
  { start: 36.52, end: 44.76, text: "aplicar bioestimuladores para que a fin de año tu piel llegue a su pico máximo de firmeza, de grosor, de luminosidad natural." },
  { start: 44.76, end: 49.43, text: "Si venís diez días antes, solo podemos hacer una hidratación superficial." },
  { start: 49.43, end: 57.13, text: "Planificar con criterio médico es la diferencia entre un cambio estructural real y un maquillaje pasajero." },
  { start: 57.13, end: 62.56, text: "Llegar descansada y con la piel luminosa a fin de año se planifica con tiempo." },
  { start: 62.56, end: 67.27, text: "¿Ya tenés los eventos agendados para noviembre o diciembre?" },
  { start: 67.27, end: 69.4, text: "Te leo." },
];

// KEEP: 9 tramos, 63.70s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [1.300, 4.200],
  [4.367, 10.567],
  [10.867, 13.033],
  [13.500, 19.733],
  [20.133, 44.733],
  [45.067, 49.400],
  [49.733, 56.967],
  [57.667, 67.133],
  [67.433, 68.000],
];

export const vcFiestas: ReelConfig = {
  id: "VcFiestas",
  title: "dra-fiestas-de-fin-de-ano",
  dir: "vc-fiestas",
  ...consulA,
  face: { x: 0.45, y: 0.4 },
  zones: { hook: 1080, top: 140 },
  handle: HANDLE.consul,
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["casamiento,", "hoy.", "colágeno", "fibroblasto,", "60", "margen,", "bioestimuladores", "firmeza,", "superficial.", "real", "maquillaje", "tiempo."],
  hook: { eyebrow: "Fiestas de fin de año", parts: ["¿Tenés un ", { em: "evento" }, "?"], to: { word: "hoy.", offset: 0.3 } },
  callouts: [
    { kind: "card", at: { word: "Error" }, eyebrow: "Error número 1", parts: ["Acordarte de tu rostro ", { em: "dos semanas antes" }] },
    { kind: "number", at: { word: "45" }, value: "45–60", label: "días tarda el colágeno" },
    { kind: "stamp", at: { word: "margen" }, text: "2 meses de margen", icon: "check" },
    {
      kind: "list",
      at: { word: "tecnología" },
      title: [{ em: "Con tiempo" }],
      items: [
        { text: "Tecnología", at: { word: "tecnología" } },
        { text: "Bioestimuladores", at: { word: "bioestimuladores" } },
        { text: "Firmeza y luminosidad", at: { word: "firmeza" } },
      ],
    },
    { kind: "versus", at: { word: "diez" }, rightAt: { word: "Planificar" }, left: "10 días: solo hidratación", right: "2 meses: cambio real", good: "right" },
    { kind: "big", at: { word: "maquillaje" }, parts: ["Cambio real, ", { em: "no maquillaje" }] },
    { kind: "quote", at: { word: "Llegar" }, parts: ["Llegar luminosa ", { em: "se planifica" }] },
  ],
  cta: { at: { word: "agendados" }, kicker: "¿Tenés eventos agendados?", button: "ESCRIBIME" },
  end: { parts: ["Lo lindo ", { em: "se planifica" }, "."] },
  music: { preset: "luminoso", seed: 81 },
};

export const vcFiestasB = versionB(vcFiestas, { ...consulB, hookEyebrow: "Antes de las fiestas", hookParts: ["El colágeno ", { em: "tarda 60 días" }] });
