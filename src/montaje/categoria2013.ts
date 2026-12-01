import { FOTOS_NENES } from "./fotos-nenes";
import { MontajeConfig, Titulo, Toma, Tramo } from "./types";

// Video de despedida de la Categoría 2013 (club del cuñado de Gaby), de chicos a grandes,
// con "Del barrio pa' la cancha" (Luck Ra & Soledad). Cada foto dura 2, 4 u 8 pulsos de la
// canción (≈ 96 BPM) para que los cambios caigan a tiempo.
const PULSO = 60 / 95.7;
const PRIMER_PULSO = 0.49;

const f = (foto: string, pulsos: number, extra: Partial<Toma> = {}, titulo?: Titulo): Tramo => ({
  dur: pulsos * PULSO,
  tomas: [{ foto, mov: pulsos >= 4 ? "in" : "out", ...extra }],
  titulo,
});
const cap = (a: string, b: string, y = 1180): Titulo => ({ lineas: [{ t: a, estilo: "fuerte", tam: 84 }, { t: b, estilo: "serifNeon", tam: 140 }], y, at: 0.15 });

const tramos: Tramo[] = [
  // Los comienzos (camisetas a rayas, los más chiquitos)
  {
    dur: 4 * PULSO + PRIMER_PULSO,
    tomas: [{ foto: "19", mov: "in" }],
    titulo: { lineas: [{ t: "Categoría", estilo: "fuerte", tam: 90 }, { t: "2013", estilo: "serifNeon", tam: 220 }], y: 760, at: 0.3 },
  },
  f("17", 4),
  f("18", 4, {}, cap("Los", "comienzos")),
  f("20", 4),
  f("23", 2),
  f("22", 4),
  f("40", 2),
  f("13", 4),
  f("54", 4),
  // Gol de los más chiquitos: la canción baja y se escucha el grito de la tribuna.
  {
    voz: { src: "v3.wav", desde: 9.0, hasta: 9.0 + 11 * PULSO, texto: "", subtitulos: false },
    tomas: [{ clip: "v3", desde: 9.0, mov: "in" }],
    titulo: { lineas: [{ t: "El primer", estilo: "fuerte", tam: 84 }, { t: "¡GOL!", estilo: "serifNeon", tam: 200 }], y: 700, at: 3.9, dur: 2.9 },
  },
  // Creciendo juntos (camisetas azules)
  f("01", 4, {}, cap("Creciendo", "juntos")),
  f("25", 2),
  f("16", 2),
  f("46", 4),
  f("02", 4, {}, cap("Las primeras", "copas", 1250)),
  f("39", 4),
  f("43", 2),
  f("42", 2),
  f("36", 2),
  f("37", 2),
  f("56", 2),
  f("57", 2),
  // Puro corazón (camisetas oscuras con el águila)
  f("55", 2),
  f("03", 4, {}, cap("Puro", "corazón", 1250)),
  f("27", 2),
  f("14", 4, {}, cap("Festejos", "en equipo", 700)),
  f("26", 2),
  f("30", 2),
  f("32", 2),
  f("35", 2),
  f("38", 4),
  f("53", 2),
  f("51", 2),
  f("52", 2),
  f("59", 2),
  // Amigos para siempre
  f("34", 2, {}, { lineas: [{ t: "Amigos", estilo: "serifNeon", tam: 150 }, { t: "para siempre", estilo: "fuerte", tam: 84 }], y: 760, at: 0.15, dur: 2.4 }),
  f("44", 2),
  f("45", 4),
  f("41", 2),
  f("47", 4),
  // Los últimos segundos de este video terminan en gol: se ve la jugada y se escucha el grito.
  {
    voz: { src: "v1.wav", desde: 34.2 - 19 * PULSO, hasta: 34.2, texto: "", subtitulos: false },
    tomas: [{ clip: "v1", desde: 34.2 - 19 * PULSO, mov: "in" }],
    titulo: { lineas: [{ t: "¡GOOOL!", estilo: "serifNeon", tam: 190 }], y: 760, at: 19 * PULSO - 1.0, dur: 1.6 },
  },
  // La última temporada
  f("60", 4, {}, cap("La última", "temporada", 1250)),
  f("05", 2),
  f("10", 2),
  f("11", 2),
  f("04", 2),
  f("12", 2),
  f("06", 2),
  f("08", 2),
  f("15", 2),
  f("48", 4),
  f("49", 2),
  f("61", 2),
  f("64", 2),
  // El último partido (globos "2013"): la jugada y el festejo, que sigue sobre la foto del equipo.
  {
    voz: { src: "v2.wav", desde: 10.5, hasta: 10.5 + 14 * PULSO, texto: "", subtitulos: false },
    tomas: [{ clip: "v2", desde: 10.5, dur: 5.4, mov: "in" }, { foto: "50", mov: "in" }],
    titulo: { lineas: [{ t: "¡Golazo!", estilo: "serifNeon", tam: 170 }], y: 760, at: 5.0, dur: 3.4 },
  },
  f("65", 8, { mov: "in" }, { lineas: [{ t: "Gracias por", estilo: "fuerte", tam: 84 }, { t: "tantos goles", estilo: "serifNeon", tam: 130 }], y: 1250, at: 0.6, dur: 4.2 }),
];

export const categoria2013: MontajeConfig = {
  id: "Categoria2013",
  titulo: "categoria-2013-del-barrio-pa-la-cancha",
  handle: "",
  carpeta: "nenes",
  tamanos: FOTOS_NENES,
  transicion: "suave",
  efectos: false,
  acento: "#4FC3FF",
  acento2: "#FFFFFF",
  tramos,
  cierre: {
    insignia: "2013",
    lineas: [{ t: "Del barrio", estilo: "fuerte", tam: 90 }, { t: "pa' la cancha", estilo: "serifNeon", tam: 130 }],
    sub: "Categoría 2013",
  },
  musica: { preset: "", seed: 0 },
};
