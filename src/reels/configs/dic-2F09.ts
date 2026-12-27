import { Segment } from "../../lib/timeline";
import { ReelConfig } from "../engine/types";
import { dicBase } from "./dic-comun";

// Hilos tensores: qué son, para qué sirven, cuánto duran y cómo es el procedimiento.
const RAW_SEGMENTS: Segment[] = [
  { start: 16.46, end: 20.83, text: "Todos preguntan por hilos tensores, pero quizás no sabés para qué sirven." },
  { start: 54.67, end: 58.32, text: "¿Qué son? Hilos muy finos que se colocan debajo de la piel." },
  { start: 66.78, end: 67.68, text: "¿Para qué sirven?" },
  { start: 67.79, end: 71.96, text: "Dan un efecto de sostén y estimulan tu propio colágeno." },
  { start: 79.85, end: 85.35, text: "Sirven para flacidez de leve a moderada. No van a reemplazar una cirugía." },
  { start: 96.37, end: 97.21, text: "¿Cuánto duran?" },
  { start: 97.29, end: 100.31, text: "Aproximadamente entre 6 y 8 meses." },
  { start: 120.52, end: 128.37, text: "¿Cómo es el procedimiento? Se realiza en consultorio con anestesia local y el tiempo de tratamiento es aproximadamente 15 minutos." },
  { start: 135.12, end: 137.19, text: "Guardá este video para tenerlo a mano." },
];

// KEEP: 7 tramos, 33.23s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [16.400, 20.900],
  [54.600, 58.433],
  [66.733, 72.067],
  [79.800, 85.433],
  [96.300, 100.400],
  [120.633, 128.433],
  [135.233, 137.267],
];

export const dic2f09: ReelConfig = {
  ...dicBase,
  id: "Dic2F09",
  title: "dra-hilos-tensores-para-que-sirven",
  dir: "dic-2F09",
  face: { x: 0.5, y: 0.25 },
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["hilos", "tensores", "finos", "piel", "sostén", "colágeno", "flacidez", "moderada", "cirugía", "meses", "consultorio", "anestesia", "minutos", "guardá"],
  hook: { eyebrow: "Hilos tensores", parts: ["¿Para qué ", { em: "sirven" }, "?"], to: { word: "sirven", offset: 0.5 } },
  callouts: [
    { kind: "card", at: { word: "finos" }, eyebrow: "Qué son", parts: ["Hilos ", { em: "muy finos" }, " bajo la piel"] },
    {
      kind: "list",
      at: { word: "sostén" },
      title: ["Para qué ", { em: "sirven" }],
      items: [
        { text: "Efecto sostén", at: { word: "sostén" } },
        { text: "Estimulan tu colágeno", at: { word: "colágeno" } },
      ],
    },
    { kind: "big", at: { word: "moderada" }, parts: ["Flacidez ", { em: "leve a moderada" }] },
    { kind: "stamp", at: { word: "cirugía" }, text: "No reemplazan una cirugía", icon: "alert" },
    { kind: "number", at: { word: "meses" }, value: "6–8", label: "meses de duración" },
    {
      kind: "list",
      at: { word: "procedimiento" },
      title: ["El ", { em: "procedimiento" }],
      items: [
        { text: "En consultorio", at: { word: "consultorio" } },
        { text: "Anestesia local", at: { word: "anestesia" } },
        { text: "≈ 15 minutos", at: { word: "minutos" } },
      ],
    },
  ],
  cta: { at: { word: "guardá" }, kicker: "Tenelo a mano", button: "GUARDALO" },
  end: { parts: ["Hilos tensores: ", { em: "sostén y colágeno" }, "."] },
};
