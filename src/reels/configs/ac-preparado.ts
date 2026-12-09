import { Segment } from "../../lib/timeline";
import { HANDLE } from "../handles";
import { ReelConfig } from "../engine/types";
import { academyA, academyB, versionB } from "./version-b";

// Academy — "¿No sé si estoy preparada para esto?": no hace falta saberlo todo para empezar.
const RAW_SEGMENTS: Segment[] = [
  { start: 1.1, end: 3.54, text: "¿Te suena? «No sé si estoy preparada para esto»." },
  { start: 3.54, end: 7.84, text: "No necesitás saberlo todo para empezar a crecer." },
  { start: 7.84, end: 9.49, text: "Necesitás estudiar," },
  { start: 9.49, end: 12.2, text: "rodearte de buenos docentes," },
  { start: 12.2, end: 14.25, text: "preguntar sin vergüenza" },
  { start: 14.25, end: 19.16, text: "y tener la humildad suficiente para reconocer lo que todavía no sabés," },
  { start: 19.16, end: 20.8, text: "porque ya lo vas a aprender." },
  { start: 20.8, end: 23.72, text: "Un buen profesional no es el que nunca duda." },
  { start: 23.72, end: 28.5, text: "Es el que sabe qué hacer con esa duda." },
];

// KEEP: 9 tramos, 22.53s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [1.033, 3.867],
  [4.833, 7.867],
  [8.133, 9.533],
  [9.700, 11.900],
  [12.800, 14.233],
  [14.467, 20.567],
  [21.133, 23.600],
  [24.200, 26.433],
  [26.700, 27.533],
];

export const acPreparado: ReelConfig = {
  id: "AcPreparado",
  title: "academy-no-se-si-estoy-preparada",
  dir: "ac-preparado",
  ...academyA,
  face: { x: 0.5, y: 0.17 },
  zones: { hook: 1000, top: 960 },
  handle: HANDLE.academy,
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["preparada", "todo", "crecer.", "estudiar,", "docentes,", "vergüenza", "humildad", "duda."],
  hook: { eyebrow: "¿Te suena?", parts: ["«No sé si estoy ", { em: "preparada»" }] },
  callouts: [
    { kind: "big", at: { word: "saberlo" }, parts: ["No necesitás ", { em: "saberlo todo" }] },
    {
      kind: "list",
      at: { word: "Necesitás" },
      title: [{ em: "Necesitás" }],
      items: [
        { text: "Estudiar", at: { word: "estudiar" } },
        { text: "Buenos docentes", at: { word: "docentes" } },
        { text: "Preguntar sin vergüenza", at: { word: "preguntar" } },
        { text: "Humildad", at: { word: "humildad" } },
      ],
    },
    { kind: "quote", at: { word: "profesional" }, to: { word: "duda.", offset: 0.6 }, parts: ["Un buen profesional ", { em: "sabe qué hacer con la duda" }] },
  ],
  end: { parts: ["Empezá ", { em: "acompañada" }, "."], sub: "Paola Limbozzi Academy" },
  music: { preset: "academy", seed: 89 },
};

export const acPreparadoB = versionB(acPreparado, { ...academyB, hookEyebrow: "Para quienes empiezan", hookParts: ["Dudar ", { em: "está bien" }] });
