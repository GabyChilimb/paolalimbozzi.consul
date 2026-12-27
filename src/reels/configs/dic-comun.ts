import { HANDLE } from "../handles";
import { consulA } from "./version-b";

// Videos de diciembre 2026 (@dra.paolalimbozzi): sin música y con efectos de sonido muy suaves.
export const dicBase = {
  ...consulA,
  handle: HANDLE.consul,
  sfxScale: 0.3,
};
