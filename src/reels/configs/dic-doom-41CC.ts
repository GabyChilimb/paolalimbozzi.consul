import { Segment } from "../../lib/timeline";
import { ReelConfig } from "../engine/types";
import { dicBase } from "./dic-comun";

// Doom e Iron Man (2): la piel de Doom vs. la de Tony Stark.
const RAW_SEGMENTS: Segment[] = [
  { start: 22.14, end: 28.43, text: "La diferencia de piel entre Doom y Tony Stark no es solo el guion." },
  { start: 30.96, end: 32.01, text: "Es calidad de piel." },
  { start: 57.98, end: 64.72, text: "La de Doom es una piel fotocrono envejecida, craquelada, opaca, destruida." },
  { start: 81.28, end: 84.42, text: "Sin buenos hábitos, sin hidratación, sin dormir," },
  { start: 84.77, end: 86.92, text: "y la maldad pasándole factura." },
  { start: 132.19, end: 138.1, text: "La de Tony Stark es piel descansada, luminosa y trabajada con criterio:" },
  { start: 144.37, end: 147.03, text: "toxina botulínica para atenuar arrugas," },
  { start: 153.56, end: 156.55, text: "rellenos de ácido hialurónico donde falta soporte," },
  { start: 161.67, end: 165.6, text: "bioestimuladores, hilos para mejorar la tensión de la piel" },
  { start: 165.81, end: 167.74, text: "y biorregeneración." },
  { start: 177.94, end: 182.89, text: "¡Ojo! Ningún tratamiento tapa hábitos destrozados para siempre." },
  { start: 220.94, end: 225.61, text: "La ética médica es ordenar la base primero y ver qué suma de verdad." },
  { start: 230.51, end: 233.85, text: "¿Qué te parece más difícil de revertir en la consulta?" },
  { start: 239.74, end: 243.02, text: "¿El daño solar acumulado o la falta de constancia?" },
  { start: 275.79, end: 278.55, text: "Si querés tener la piel similar a Tony Stark," },
  { start: 279.05, end: 280.37, text: "te espero para una evaluación." },
];

// KEEP: 14 tramos, 59.83s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [22.067, 28.533],
  [30.900, 32.100],
  [58.067, 64.833],
  [81.133, 87.033],
  [132.133, 138.200],
  [144.333, 147.167],
  [153.467, 156.800],
  [161.600, 167.600],
  [177.867, 183.000],
  [220.867, 225.700],
  [230.467, 233.933],
  [239.667, 243.133],
  [275.767, 278.667],
  [279.000, 280.467],
];

export const dicdoom41cc: ReelConfig = {
  ...dicBase,
  id: "DicDoom41CC",
  title: "dra-piel-de-doom-vs-tony-stark",
  dir: "dic-doom-41CC",
  face: { x: 0.5, y: 0.25 },
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["Doom", "Stark", "calidad", "envejecida", "craquelada", "opaca", "destruida", "hábitos", "hidratación", "dormir", "maldad", "descansada", "luminosa", "criterio", "toxina", "hialurónico", "bioestimuladores", "hilos", "biorregeneración", "ojo", "ética", "solar", "constancia", "evaluación"],
  hook: { eyebrow: "Doom vs. Iron Man", parts: ["No es el guion: es ", { em: "calidad de piel" }], to: { word: "calidad", offset: 0.8 } },
  callouts: [
    {
      kind: "list",
      at: { word: "envejecida" },
      title: ["La piel de ", { em: "Doom" }],
      items: [
        { text: "Fotocrono envejecida", at: { word: "envejecida" } },
        { text: "Craquelada y opaca", at: { word: "craquelada" } },
        { text: "Sin hábitos ni descanso", at: { word: "hábitos" } },
      ],
    },
    {
      kind: "list",
      at: { word: "toxina" },
      title: ["La de ", { em: "Tony Stark" }],
      items: [
        { text: "Toxina botulínica", at: { word: "toxina" } },
        { text: "Ácido hialurónico", at: { word: "hialurónico" } },
        { text: "Bioestimuladores e hilos", at: { word: "bioestimuladores" } },
        { text: "Biorregeneración", at: { word: "biorregeneración" } },
      ],
    },
    { kind: "stamp", at: { word: "tratamiento", after: 60 }, text: "Sin hábitos no hay milagros", icon: "alert" },
    { kind: "quote", at: { word: "ética" }, parts: ["Ordenar la base ", { em: "primero" }] },
    { kind: "card", at: { word: "revertir" }, eyebrow: "¿Qué es más difícil?", parts: ["Daño solar ", { em: "o falta de constancia" }] },
  ],
  cta: { at: { word: "evaluación" }, kicker: "Piel tipo Tony Stark", button: "ESCRIBIME" },
  end: { parts: ["Calidad de piel, ", { em: "con criterio" }, "."] },
};
