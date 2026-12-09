import { PERFIL } from "../handles";
import { Part, ReelConfig } from "../engine/types";

// Dos ediciones del mismo crudo para publicar como reels de prueba: la "A" (elegante) y la "B"
// (impacto), con otro estilo, otro gancho y otra música.

// @dra.paolalimbozzi — A: tarjetas negras, dorado en itálica, resaltador (colores de marca).
export const consulA = {
  style: "editorial" as const,
  profile: PERFIL.consul,
  lookOverride: {
    accent: "#D4AF37",
    accent2: "#4A93A8",
    cardBg: "#1B1815",
    cardInk: "#FFFFFF",
    marker: "#F2D04B",
    captions: "marker",
    captionsY: 1450,
    zoom: "punch",
    zoomAmount: 0.1,
    cut: "whip",
    motionBlur: true,
    leak: false,
    particles: "sparkle",
    grade: "contrast(1.05) saturate(1.03) brightness(1.01)",
    vignette: 0.18,
    sfx: { enter: "whoosh", item: "pop", big: "impacto", stamp: "pop-alto", cta: "ding", riser: "riser", end: "sting", note: "click" },
  },
};

// @dra.paolalimbozzi — B: títulos condensados en mayúsculas, una palabra por vez, zoom de golpe.
export const consulB = {
  style: "pop" as const,
  lookOverride: { accent: "#F5C518", accent2: "#4A93A8", motionBlur: true, captionsY: 1480 },
};

// Academy — A: crema, dorado y teal; B: noche (azul-negro y dorado) con barridos.
export const academyA = { style: "academia" as const, lookOverride: { motionBlur: true, cut: "whip" } };
export const academyB = { style: "noche" as const, lookOverride: { motionBlur: true, cut: "whip", particles: "dust" } };

export const versionB = (a: ReelConfig, cambios: Partial<ReelConfig> & { hookParts: Part[]; hookEyebrow?: string }): ReelConfig => {
  const { hookParts, hookEyebrow, ...resto } = cambios;
  return {
    ...a,
    id: `${a.id}B`,
    title: `${a.title}-version-b`,
    hook: { ...a.hook, parts: hookParts, eyebrow: hookEyebrow ?? a.hook.eyebrow },
    musicFile: "musica-b.m4a",
    ...resto,
  };
};
