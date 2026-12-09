import { Segment } from "../../lib/timeline";
import { HANDLE } from "../handles";
import { ReelConfig } from "../engine/types";
import { consulA, consulB, versionB } from "./version-b";

// Video cara — "Ojeras": no toda ojera se rellena con ácido hialurónico.
const RAW_SEGMENTS: Segment[] = [
  { start: 1.67, end: 4.26, text: "Si tenés ojeras oscuras o hinchadas" },
  { start: 4.26, end: 7.5, text: "y te ofrecieron rellenártelas con ácido hialurónico," },
  { start: 7.5, end: 9.44, text: "frená un segundo." },
  { start: 9.44, end: 13.46, text: "Porque la mayoría de los pacientes que llegan acá pidiendo un relleno" },
  { start: 13.46, end: 16.88, text: "en esta zona, en realidad se van del consultorio" },
  { start: 16.88, end: 18.82, text: "sin un solo pinchazo." },
  { start: 18.82, end: 24.53, text: "La jeringa de ácido hialurónico solo sirve para un tipo específico de ojera:" },
  { start: 24.53, end: 28.32, text: "el hundimiento anatómico con pérdida ósea." },
  { start: 28.32, end: 36.32, text: "Si tu ojera es por pigmentación oscura, por mala circulación venosa o tenés tendencia a retener líquido al despertar," },
  { start: 36.32, end: 39.87, text: "poner un producto que retiene agua como el ácido hialurónico" },
  { start: 39.87, end: 44.26, text: "solo va a crear bolsas artificiales y una mirada deformada." },
  { start: 44.26, end: 46.42, text: "Para esas ojeras no usamos rellenos." },
  { start: 46.42, end: 50.91, text: "Usamos protocolos de calidad de piel, activos despigmentantes" },
  { start: 50.91, end: 55.28, text: "y aparatología que estimula el drenaje linfático sin sumar volumen." },
  { start: 55.28, end: 59.59, text: "Un mal diagnóstico en la ojera puede perseguirte durante muchos años." },
  { start: 59.59, end: 63.5, text: "¿Y qué tipo de ojera sentís que tenés vos?" },
];

// KEEP: 7 tramos, 57.13s · pausas internas recortadas (tools/pausas.py) · perfil de voz "ruidosa"
const KEEP: [number, number][] = [
  [1.700, 4.200],
  [4.367, 9.100],
  [10.000, 18.480],
  [19.400, 28.067],
  [28.633, 55.133],
  [55.500, 59.433],
  [60.000, 62.500],
];

export const vcOjeras: ReelConfig = {
  id: "VcOjeras",
  title: "dra-ojeras-no-todas-se-rellenan",
  dir: "vc-ojeras",
  ...consulA,
  face: { x: 0.5, y: 0.27 },
  zones: { hook: 1060, top: 980 },
  handle: HANDLE.consul,
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["ojeras", "hialurónico,", "pinchazo.", "hundimiento", "ósea.", "pigmentación", "circulación", "líquido", "bolsas", "rellenos.", "drenaje", "diagnóstico"],
  hook: { eyebrow: "Ojeras", parts: ["¿Rellenar tus ", { em: "ojeras" }, "?"], to: { word: "frená", offset: 0.8 } },
  callouts: [
    { kind: "big", at: { word: "pinchazo" }, parts: ["Sin un solo ", { em: "pinchazo" }] },
    { kind: "card", at: { word: "hundimiento" }, eyebrow: "El relleno solo sirve para", parts: ["Hundimiento ", { em: "con pérdida ósea" }] },
    {
      kind: "list",
      at: { word: "pigmentación" },
      title: ["Otras ", { em: "ojeras" }],
      items: [
        { text: "Pigmentación", at: { word: "pigmentación" } },
        { text: "Mala circulación", at: { word: "circulación" } },
        { text: "Retención de líquido", at: { word: "retener" } },
      ],
    },
    { kind: "stamp", at: { word: "bolsas" }, text: "Bolsas artificiales", icon: "cross" },
    {
      kind: "list",
      at: { word: "protocolos" },
      title: [{ em: "Lo que usamos" }],
      items: [
        { text: "Calidad de piel", at: { word: "calidad" } },
        { text: "Despigmentantes", at: { word: "despigmentantes" } },
        { text: "Drenaje linfático", at: { word: "drenaje" } },
      ],
    },
    { kind: "quote", at: { word: "diagnóstico" }, parts: ["Un mal diagnóstico ", { em: "te persigue años" }] },
  ],
  cta: { at: { word: "tipo", after: 59 }, kicker: "¿Qué ojera tenés?", button: "CONTAME" },
  end: { parts: ["Primero el ", { em: "diagnóstico" }, "."] },
  music: { preset: "suave", seed: 82 },
};

export const vcOjerasB = versionB(vcOjeras, { ...consulB, hookEyebrow: "Frená un segundo", hookParts: ["No toda ojera ", { em: "se rellena" }] });
