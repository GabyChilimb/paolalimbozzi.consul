import { Segment } from "../../lib/timeline";
import { HANDLE } from "../handles";
import { ReelConfig } from "../engine/types";
import { consulA, consulB, versionB } from "./version-b";

// Video cara — "Cara de Ozempic": bajar rápido de peso y la cara envejece.
const RAW_SEGMENTS: Segment[] = [
  { start: 1.19, end: 2.59, text: "¿Bajaste de peso?" },
  { start: 2.59, end: 4.58, text: "Tu cuerpo está como querías," },
  { start: 4.58, end: 9.32, text: "pero te mirás al espejo y sentís que la cara envejeció 10 años de golpe." },
  { start: 9.32, end: 17.59, text: "¿Escuchaste hablar del fenómeno de la cara de Ozempic? Como médica te explico qué pasa anatómicamente" },
  { start: 17.59, end: 23.95, text: "con tu piel cuando bajás rápido de peso. Cuando el descenso de peso es muy brusco," },
  { start: 23.95, end: 33.03, text: "no solo perdés grasa corporal: se desinflan los compartimientos grasos profundos de la cara que sostienen las mejillas y la órbita del ojo." },
  { start: 33.03, end: 37.44, text: "El problema es que la piel no se retrae a la misma velocidad," },
  { start: 37.44, end: 42.6, text: "entonces te queda como un traje grande para esa estructura." },
  { start: 42.6, end: 49.0, text: "El peor error médico acá es intentar inflar toda esa piel con 10 jeringas de ácido hialurónico." },
  { start: 49.0, end: 54.5, text: "Lo que hay que hacer es compactar el tejido con tecnología profunda, por ejemplo HIFU," },
  { start: 54.5, end: 59.4, text: "y usar bioestimuladores para que la propia piel tenga mayor elasticidad y firmeza." },
  { start: 59.4, end: 65.65, text: "Acompañar este descenso de peso con sostén médico facial es la clave para no perder la frescura." },
  { start: 65.65, end: 69.3, text: "¿Notaste cambios en tu rostro al bajar de peso?" },
];

// KEEP: 16 tramos, 61.77s · pausas internas recortadas (tools/pausas.py) · perfil de voz "ruidosa"
const KEEP: [number, number][] = [
  [1.133, 2.400],
  [2.767, 4.433],
  [4.667, 9.033],
  [9.567, 9.733],
  [9.900, 13.400],
  [14.033, 17.433],
  [17.900, 19.467],
  [19.533, 20.467],
  [21.267, 26.167],
  [26.433, 32.767],
  [33.500, 39.533],
  [39.700, 41.800],
  [42.100, 48.767],
  [49.167, 58.933],
  [59.233, 65.500],
  [65.933, 69.100],
];

export const vcOzempic: ReelConfig = {
  id: "VcOzempic",
  title: "dra-cara-de-ozempic",
  dir: "vc-ozempic",
  ...consulA,
  face: { x: 0.5, y: 0.36 },
  zones: { hook: 1100, top: 140 },
  handle: HANDLE.consul,
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["peso?", "10", "Ozempic?", "brusco,", "desinflan", "mejillas", "órbita", "traje", "jeringas", "HIFU,", "bioestimuladores", "frescura."],
  hook: { eyebrow: "¿Bajaste de peso?", parts: ["La cara ", { em: "envejeció 10 años" }], to: { word: "golpe.", offset: 0.3 } },
  callouts: [
    { kind: "card", at: { word: "fenómeno" }, eyebrow: "El fenómeno", parts: ["Cara de ", { em: "Ozempic" }] },
    {
      kind: "list",
      at: { word: "desinflan" },
      title: ["Se ", { em: "desinflan" }],
      items: [
        { text: "Compartimientos grasos", at: { word: "compartimientos" } },
        { text: "Mejillas", at: { word: "mejillas" } },
        { text: "Órbita del ojo", at: { word: "órbita" } },
      ],
    },
    { kind: "big", at: { word: "traje" }, parts: ["Un traje ", { em: "demasiado grande" }] },
    { kind: "stamp", at: { word: "jeringas" }, text: "10 jeringas: no", icon: "cross" },
    {
      kind: "list",
      at: { word: "compactar" },
      title: [{ em: "Lo que hay que hacer" }],
      items: [
        { text: "Tecnología profunda (HIFU)", at: { word: "HIFU" } },
        { text: "Bioestimuladores", at: { word: "bioestimuladores" } },
      ],
    },
    { kind: "quote", at: { word: "sostén" }, parts: ["Sostén médico ", { em: "para no perder frescura" }] },
  ],
  cta: { at: { word: "Notaste" }, kicker: "¿Notaste cambios?", button: "CONTAME" },
  end: { parts: ["Bajar de peso ", { em: "sin perder frescura" }, "."] },
  music: { preset: "luminoso", seed: 84 },
};

export const vcOzempicB = versionB(vcOzempic, { ...consulB, hookEyebrow: "Como médica te explico", hookParts: ["¿Cara de ", { em: "Ozempic" }, "?"] });
