import { Segment } from "../../lib/timeline";
import { HANDLE } from "../handles";
import { ReelConfig } from "../engine/types";
import { academyA, academyB, versionB } from "./version-b";

// Academy — "¿Cuánto de lo que aprendiste hace 5 años sigue igual?": actualizarse.
const RAW_SEGMENTS: Segment[] = [
  { start: 2.03, end: 6.8, text: "¿Cuánto de lo que aprendiste hace cinco años sigue siendo exactamente igual que hoy?" },
  { start: 6.8, end: 13.47, text: "La ciencia cambia, la evidencia cambia y nosotros también tenemos que estar dispuestos a cambiar." },
  { start: 13.47, end: 18.25, text: "Porque actualizarse no significa reconocer que antes no sabíamos." },
  { start: 18.25, end: 21.55, text: "Significa entender cómo funciona la ciencia." },
  { start: 21.55, end: 28.39, text: "El conocimiento que nunca se cuestiona deja de ser conocimiento y se convierte en dogma." },
  { start: 28.39, end: 31.41, text: "¿Vos estás preparado para cambiar?" },
];

// KEEP: 7 tramos, 25.00s · pausas internas recortadas (tools/pausas.py) · perfil de voz "ruidosa"
const KEEP: [number, number][] = [
  [2.000, 6.600],
  [7.300, 13.167],
  [13.833, 18.133],
  [18.433, 21.167],
  [22.000, 25.000],
  [25.133, 28.000],
  [28.967, 30.733],
];

export const acActualizarse: ReelConfig = {
  id: "AcActualizarse",
  title: "academy-actualizarse",
  dir: "ac-actualizarse",
  ...academyA,
  face: { x: 0.5, y: 0.55 },
  zones: { hook: 1250, top: 180 },
  handle: HANDLE.academy,
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["cinco", "ciencia", "evidencia", "cambiar.", "actualizarse", "cuestiona", "dogma.", "preparado"],
  hook: { eyebrow: "Para profesionales", parts: ["¿Lo que aprendiste ", { em: "hace 5 años" }, "?"] },
  callouts: [
    {
      kind: "list",
      at: { word: "ciencia" },
      title: [{ em: "Cambia" }],
      items: [
        { text: "La ciencia", at: { word: "ciencia" } },
        { text: "La evidencia", at: { word: "evidencia" } },
        { text: "Nosotros", at: { word: "nosotros" } },
      ],
    },
    { kind: "card", at: { word: "actualizarse" }, eyebrow: "Actualizarse", parts: ["No es reconocer ", { em: "que no sabíamos" }] },
    { kind: "big", at: { word: "dogma" }, parts: ["Sin cuestionar, ", { em: "es dogma" }] },
  ],
  cta: { at: { word: "preparado" }, kicker: "¿Estás preparado para cambiar?", button: "FORMATE CON NOSOTROS" },
  end: { parts: ["La ciencia ", { em: "se actualiza" }, "."], sub: "Paola Limbozzi Academy" },
  music: { preset: "academy", seed: 88 },
};

export const acActualizarseB = versionB(acActualizarse, { ...academyB, hookEyebrow: "La ciencia cambia", hookParts: ["¿Conocimiento ", { em: "o dogma" }, "?"] });
