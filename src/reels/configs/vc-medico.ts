import { Segment } from "../../lib/timeline";
import { HANDLE } from "../handles";
import { ReelConfig } from "../engine/types";
import { consulA, consulB, versionB } from "./version-b";

// Video cara — "Médico o no médico": la diferencia se nota cuando algo se complica.
const RAW_SEGMENTS: Segment[] = [
  { start: 1.26, end: 4.54, text: "La diferencia entre hacerte un procedimiento" },
  { start: 4.54, end: 10.56, text: "con un médico especialista o en un lugar no médico, ¿se nota cuando todo" },
  { start: 10.56, end: 12.26, text: "sale bien? No." },
  { start: 12.26, end: 14.45, text: "Se nota cuando algo se complica." },
  { start: 14.45, end: 17.38, text: "Lo que nadie te cuenta de la medicina estética:" },
  { start: 17.38, end: 20.74, text: "¿cómo se maneja la seguridad del paciente?" },
  { start: 20.74, end: 24.75, text: "Cualquiera puede aprender una técnica mecánica" },
  { start: 24.75, end: 29.41, text: "de apretar el émbolo de una jeringa o pasar un cabezal," },
  { start: 29.41, end: 33.19, text: "pero solo un médico con años de formación" },
  { start: 33.19, end: 36.33, text: "comprende la anatomía vascular profunda," },
  { start: 36.33, end: 40.48, text: "sabe reconocer un signo de alarma circulatoria a tiempo" },
  { start: 40.48, end: 47.06, text: "y tiene en su consultorio medicación de urgencia para revertir cualquier complicación de inmediato." },
  { start: 47.06, end: 50.91, text: "La estética sigue siendo un acto médico." },
  { start: 50.91, end: 57.17, text: "Poner tu rostro y tu cuerpo en manos de cualquier persona no es comprar un servicio estético." },
  { start: 57.17, end: 60.66, text: "Es confiarle tu salud y tu seguridad biológica." },
  { start: 60.66, end: 66.23, text: "Exigí siempre título médico y habilitación profesional." },
  { start: 66.23, end: 70.84, text: "En este consultorio, tu seguridad va antes que cualquier resultado." },
];

// KEEP: 24 tramos, 59.63s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [1.233, 4.467],
  [4.700, 8.133],
  [8.567, 10.367],
  [10.733, 11.300],
  [11.800, 12.067],
  [12.600, 14.067],
  [14.867, 17.233],
  [17.867, 20.533],
  [21.567, 24.700],
  [25.100, 27.600],
  [28.000, 29.267],
  [30.000, 33.067],
  [33.267, 36.233],
  [36.467, 40.367],
  [40.467, 42.633],
  [43.000, 46.867],
  [47.700, 50.767],
  [51.133, 54.767],
  [54.933, 57.133],
  [57.333, 60.567],
  [60.933, 62.367],
  [62.567, 66.167],
  [66.567, 68.533],
  [68.633, 70.467],
];

export const vcMedico: ReelConfig = {
  id: "VcMedico",
  title: "dra-medico-o-no-medico",
  dir: "vc-medico",
  ...consulA,
  face: { x: 0.5, y: 0.24 },
  zones: { hook: 1040, top: 960 },
  handle: HANDLE.consul,
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["médico", "complica.", "seguridad", "técnica", "anatomía", "alarma", "urgencia", "acto", "salud", "título", "habilitación"],
  hook: { eyebrow: "Seguridad del paciente", parts: ["¿Médico o ", { em: "no médico" }, "?"], to: { word: "No.", offset: 0.3 } },
  callouts: [
    { kind: "big", at: { word: "complica" }, parts: ["Se nota cuando ", { em: "algo se complica" }] },
    { kind: "versus", at: { word: "Cualquiera" }, rightAt: { word: "solo" }, left: "Aprender una técnica", right: "Formación médica", good: "right" },
    {
      kind: "list",
      at: { word: "comprende" },
      title: [{ em: "Solo un médico" }],
      items: [
        { text: "Anatomía vascular", at: { word: "anatomía" } },
        { text: "Signos de alarma", at: { word: "alarma" } },
        { text: "Medicación de urgencia", at: { word: "medicación" } },
      ],
    },
    { kind: "big", at: { word: "acto" }, parts: ["La estética es ", { em: "un acto médico" }] },
    { kind: "stamp", at: { word: "título" }, text: "Título médico", icon: "check" },
    { kind: "quote", at: { word: "seguridad", after: 66 }, parts: ["Tu seguridad ", { em: "antes que cualquier resultado" }] },
  ],
  end: { parts: ["Exigí ", { em: "título médico" }, "."] },
  music: { preset: "suave", seed: 85 },
};

export const vcMedicoB = versionB(vcMedico, { ...consulB, hookEyebrow: "Medicina estética", hookParts: ["Lo que ", { em: "nadie te cuenta" }] });
