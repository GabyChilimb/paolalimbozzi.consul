import { Segment } from "../../lib/timeline";
import { ReelConfig } from "../engine/types";
import { dicBase } from "./dic-comun";

// Papada: te miraste de perfil y lo primero que viste fue la papada.
const RAW_SEGMENTS: Segment[] = [
  { start: 14.9, end: 18.41, text: "¿Te miraste de perfil y lo primero que viste fue la papada?" },
  { start: 27.87, end: 31.33, text: "Te entiendo, es una de las cosas que más escucho en el consultorio." },
  { start: 36.28, end: 38.06, text: "La foto de perfil que borrás," },
  { start: 54.61, end: 56.37, text: "el ascensor con espejo," },
  { start: 67.62, end: 69.69, text: "la videollamada donde bajás la cámara." },
  { start: 75.35, end: 79.07, text: "Y quiero que sepas algo: es muy común y no tiene que ver con el peso." },
  { start: 82.45, end: 84.88, text: "Hay personas delgadas que también tienen papada." },
  { start: 97.43, end: 101.08, text: "No tenés que resignarte, pero tampoco elegir cualquier cosa a ciegas." },
  { start: 112.27, end: 114.86, text: "En el próximo video te explico qué opciones hay" },
  { start: 117.85, end: 120.19, text: "y por qué no todas las papadas se tratan igual." },
  { start: 127.57, end: 130.58, text: "Guardá este video, así no te perdés el próximo." },
];

// KEEP: 11 tramos, 32.83s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [14.833, 18.767],
  [27.833, 31.433],
  [36.167, 38.267],
  [54.567, 56.467],
  [67.567, 69.767],
  [75.300, 79.167],
  [82.400, 84.967],
  [97.200, 101.400],
  [112.200, 115.033],
  [117.800, 120.267],
  [127.500, 130.667],
];

export const dic7bd4: ReelConfig = {
  ...dicBase,
  id: "Dic7BD4",
  title: "dra-papada-te-miraste-de-perfil",
  dir: "dic-7BD4",
  face: { x: 0.5, y: 0.25 },
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["perfil", "papada", "consultorio", "foto", "ascensor", "videollamada", "común", "peso", "delgadas", "resignarte", "ciegas", "opciones", "igual", "guardá"],
  hook: { eyebrow: "Papada", parts: ["¿Te miraste de ", { em: "perfil" }, "?"], to: { word: "papada", offset: 0.6 } },
  callouts: [
    {
      kind: "list",
      at: { word: "foto" },
      title: ["¿Te ", { em: "pasa" }, "?"],
      items: [
        { text: "La foto de perfil que borrás", at: { word: "foto" } },
        { text: "El ascensor con espejo", at: { word: "ascensor" } },
        { text: "La videollamada sin cámara", at: { word: "videollamada" } },
      ],
    },
    { kind: "big", at: { word: "peso" }, parts: ["No tiene que ver ", { em: "con el peso" }] },
    { kind: "stamp", at: { word: "ciegas" }, text: "Nada a ciegas", icon: "alert" },
    { kind: "card", at: { word: "opciones" }, eyebrow: "En el próximo video", parts: ["Qué ", { em: "opciones" }, " hay"] },
  ],
  cta: { at: { word: "guardá" }, kicker: "No te pierdas el próximo", button: "GUARDALO" },
  end: { parts: ["No te resignes: ", { em: "informate" }, "."] },
};
