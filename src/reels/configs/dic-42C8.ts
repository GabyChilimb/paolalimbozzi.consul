import { Segment } from "../../lib/timeline";
import { ReelConfig } from "../engine/types";
import { dicBase } from "./dic-comun";

// Papada: mitos y verdades sobre el tratamiento (preguntas frecuentes).
const RAW_SEGMENTS: Segment[] = [
  { start: 25.14, end: 28.08, text: "Mitos y verdades sobre el tratamiento de la papada." },
  { start: 47.83, end: 48.98, text: "¿Cuánto dura el resultado?" },
  { start: 49.09, end: 54.72, text: "Si hablamos de lipolíticos, puede durar hasta un año. Si hablamos de MELA o endoláser, puede durar toda la vida." },
  { start: 81.8, end: 87.41, text: "¿Duele o molesta? En realidad no, utilizamos anestesia para mayor confort del paciente." },
  { start: 90.61, end: 92.17, text: "¿Cuántas sesiones hacen falta?" },
  { start: 92.37, end: 100.46, text: "Eso depende: si hablamos de lipolíticos pueden ser 6 u 8 sesiones; si hablamos de procedimientos como MELA o endoláser, se ve en la misma sesión." },
  { start: 103.79, end: 105.41, text: "¿Qué cuidados hay que tener después?" },
  { start: 105.89, end: 113.23, text: "En los tratamientos lipolíticos hay que cuidarse del sol por los hematomas, reducir el edema y no tomar duchas calientes o sauna." },
  { start: 115.93, end: 118.4, text: "Hay mucho para contar: te lo explico en la consulta." },
  { start: 136.08, end: 138.02, text: "Y si algo no sale como esperás," },
  { start: 138.25, end: 139.19, text: "no estás sola." },
  { start: 143.14, end: 146.14, text: "Me formé específicamente en resolver complicaciones," },
  { start: 151.94, end: 154.99, text: "y cada paciente sabe que me puede escribir y lo resolvemos." },
];

// KEEP: (tools/finalizar.py)
const KEEP: [number, number][] = [];

export const dic42c8: ReelConfig = {
  ...dicBase,
  id: "Dic42C8",
  title: "dra-papada-mitos-y-verdades",
  dir: "dic-42C8",
  face: { x: 0.5, y: 0.25 },
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["papada", "año", "vida", "anestesia", "confort", "sesiones", "misma", "sol", "hematomas", "edema", "duchas", "sauna", "consulta", "sola", "complicaciones", "resolvemos"],
  hook: { eyebrow: "Papada", parts: ["Mitos y ", { em: "verdades" }], to: { word: "papada", offset: 0.5 } },
  callouts: [
    {
      kind: "versus",
      at: { word: "lipolíticos" },
      left: "Lipolíticos: hasta 1 año",
      right: "MELA / endoláser: toda la vida",
      rightAt: { word: "endoláser" },
    },
    { kind: "stamp", at: { word: "anestesia" }, text: "Con anestesia", icon: "check" },
    { kind: "number", at: { word: "sesiones", after: 92 }, value: "6–8", label: "sesiones con lipolíticos" },
    {
      kind: "list",
      at: { word: "sol" },
      title: ["Cuidados ", { em: "después" }],
      items: [
        { text: "Cuidarse del sol", at: { word: "sol" } },
        { text: "Reducir el edema", at: { word: "edema" } },
        { text: "Sin duchas calientes ni sauna", at: { word: "duchas" } },
      ],
    },
    { kind: "big", at: { word: "sola" }, parts: ["No estás ", { em: "sola" }] },
    { kind: "card", at: { word: "complicaciones" }, eyebrow: "Me formé en", parts: ["Resolver ", { em: "complicaciones" }] },
  ],
  end: { parts: ["Papada: ", { em: "informate antes" }, "."] },
};
