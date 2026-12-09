import { Segment } from "../../lib/timeline";
import { HANDLE } from "../handles";
import { ReelConfig } from "../engine/types";
import { consulA, consulB, versionB } from "./version-b";

// Video cara — "Disolver un mal tratamiento cuesta el triple": lo barato sale caro.
const RAW_SEGMENTS: Segment[] = [
  { start: 1.74, end: 11.05, text: "Disolver un mal tratamiento estético cuesta el triple de tiempo, dolor y dinero que haberlo hecho bien desde el primer día." },
  { start: 11.05, end: 20.32, text: "La consulta que más tristeza me da recibir es la de pacientes que pagaron barato y ahora buscan desesperadamente cómo volver a su rostro anterior." },
  { start: 20.32, end: 25.11, text: "Porque cada semana vemos labios sobrecorregidos," },
  { start: 25.11, end: 29.02, text: "productos migrados que deforman esa sonrisa," },
  { start: 29.02, end: 32.38, text: "nódulos por aplicaciones en hogares clandestinos." },
  { start: 32.38, end: 43.43, text: "Usar enzimas como la hialuronidasa para degradar un producto mal colocado requiere múltiples sesiones, mucha paciencia y lidiar con la inflamación." },
  { start: 43.43, end: 46.41, text: "El ácido hialurónico en sí es muy seguro" },
  { start: 46.41, end: 52.23, text: "solo cuando está en manos de un especialista médico u odontólogo que domina la anatomía" },
  { start: 52.23, end: 55.34, text: "y sabe cuándo no sobrecargar el tejido." },
  { start: 55.34, end: 59.15, text: "En tu rostro, lo barato siempre sale carísimo." },
  { start: 59.15, end: 62.38, text: "Cuidá tu salud antes de buscar una oferta." },
  { start: 62.38, end: 68.17, text: "Compartile esto a quien esté pasando por este momento o a quien decida hacerse" },
  { start: 68.17, end: 69.6, text: "un retoquecito." },
];

// KEEP: 11 tramos, 62.27s · pausas internas recortadas (tools/pausas.py) · perfil de voz "media"
const KEEP: [number, number][] = [
  [1.467, 10.700],
  [11.533, 20.233],
  [21.100, 27.233],
  [27.367, 32.167],
  [32.800, 43.033],
  [43.900, 46.333],
  [46.533, 55.167],
  [55.567, 58.900],
  [59.500, 62.067],
  [62.767, 68.067],
  [68.333, 69.400],
];

export const vcDisolver: ReelConfig = {
  id: "VcDisolver",
  title: "dra-disolver-un-mal-tratamiento",
  dir: "vc-disolver",
  ...consulA,
  face: { x: 0.45, y: 0.52 },
  zones: { hook: 1180, top: 170 },
  handle: HANDLE.consul,
  raw: RAW_SEGMENTS,
  keep: KEEP,
  keywords: ["triple", "barato", "sobrecorregidos,", "migrados", "nódulos", "hialuronidasa", "sesiones,", "seguro", "anatomía", "carísimo.", "salud", "oferta."],
  hook: { eyebrow: "Lo barato sale caro", parts: ["Disolver cuesta ", { em: "el triple" }], to: { word: "dinero", offset: 0.2 } },
  callouts: [
    { kind: "number", at: { word: "dinero" }, value: "3×", label: "tiempo, dolor y dinero" },
    { kind: "card", at: { word: "tristeza" }, eyebrow: "La consulta más triste", parts: ["Pagaron barato y ", { em: "quieren volver atrás" }] },
    {
      kind: "list",
      at: { word: "semana" },
      title: [{ em: "Cada semana" }],
      items: [
        { text: "Labios sobrecorregidos", at: { word: "labios" } },
        { text: "Productos migrados", at: { word: "productos" } },
        { text: "Nódulos", at: { word: "nódulos" } },
      ],
    },
    { kind: "card", at: { word: "hialuronidasa" }, eyebrow: "Disolver con hialuronidasa", parts: ["Varias sesiones ", { em: "e inflamación" }] },
    { kind: "stamp", at: { word: "seguro" }, text: "Seguro en manos médicas", icon: "check" },
    { kind: "big", at: { word: "barato", after: 55 }, parts: ["Lo barato ", { em: "sale carísimo" }] },
  ],
  cta: { at: { word: "Compartile" }, kicker: "¿Conocés a alguien?", button: "COMPARTILO" },
  end: { parts: ["Cuidá tu salud ", { em: "antes que la oferta" }, "."] },
  music: { preset: "suave", seed: 86 },
};

export const vcDisolverB = versionB(vcDisolver, { ...consulB, hookEyebrow: "La consulta más triste", hookParts: ["¿Pagaste barato ", { em: "y salió mal" }, "?"] });
