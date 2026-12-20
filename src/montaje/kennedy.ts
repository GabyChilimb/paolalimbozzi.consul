import { HANDLE } from "../reels/handles";
import { KENNEDY_FOTOS } from "./kennedy-fotos";
import { MontajeConfig } from "./types";

// Diplomatura en Medicina Estética · Universidad Kennedy (Paola es la directora).
// Material en public/kennedy: fotos a/c/d/k (día 1, día 3, discurso, colación) y clips av/cv/dv/kv
// (los "-lento" son las tomas de 120 cuadros a un tercio de velocidad).
const base = {
  handle: HANDLE.academy,
  carpeta: "kennedy",
  tamanos: KENNEDY_FOTOS,
  transicion: "variada" as const,
  acento: "#E8323C",
  acento2: "#E5C46A",
};

export const practicosDia1: MontajeConfig = {
  ...base,
  id: "KennedyPracticos1",
  titulo: "kennedy-practicos-dia-1-medicos",
  tramos: [
    { dur: 1.6, tomas: [{ clip: "av03", desde: 0.2 }] },
    {
      dur: 2.6,
      tomas: [{ clip: "av10-lento", desde: 1 }],
      titulo: { lineas: [{ t: "Prácticos", estilo: "fuerte", tam: 96 }, { t: "Día 1", estilo: "serifNeon", tam: 200 }], y: 760, at: 0.2 },
    },
    { dur: 2.4, tomas: [{ clip: "av02-lento", desde: 2 }], titulo: { lineas: [{ t: "Médicos", estilo: "neon", tam: 120 }, { t: "en acción", estilo: "chico" }], y: 1250 } },
    { dur: 2.0, tomas: [{ foto: "a01", mov: "in", foco: { x: 0.5, y: 0.4 } }] },
    { dur: 2.8, tomas: [{ clip: "av01-lento", desde: 3 }], titulo: { lineas: [{ t: "Manos a", estilo: "fuerte", tam: 90 }, { t: "la obra", estilo: "serifNeon", tam: 150 }], y: 1200 } },
    { dur: 2.2, tomas: [{ foto: "a07", mov: "out" }] },
    { dur: 2.0, tomas: [{ foto: "a06", mov: "izq" }] },
    { dur: 2.6, tomas: [{ clip: "av04-lento", desde: 4 }], titulo: { lineas: [{ t: "Técnica", estilo: "contorno", tam: 110 }, { t: "y anatomía", estilo: "chico" }], y: 720 } },
    { dur: 2.0, tomas: [{ foto: "a08", mov: "der" }] },
    { dur: 2.4, tomas: [{ clip: "av05-lento", desde: 2 }] },
    { dur: 2.0, tomas: [{ foto: "a09", mov: "in" }], titulo: { lineas: [{ t: "Aprender", estilo: "fuerte", tam: 90 }, { t: "haciendo", estilo: "serifNeon", tam: 150 }], y: 1250 } },
    { dur: 2.4, tomas: [{ clip: "av07-lento", desde: 3 }] },
    { dur: 1.8, tomas: [{ foto: "a03", mov: "in" }] },
    { dur: 2.0, tomas: [{ foto: "a05", mov: "out" }] },
    { dur: 2.0, tomas: [{ foto: "a10", mov: "izq" }] },
    { dur: 2.4, tomas: [{ clip: "av12-lento", desde: 6 }], titulo: { lineas: [{ t: "Un gran", estilo: "fuerte", tam: 84 }, { t: "equipo", estilo: "serifNeon", tam: 160 }], y: 1250 } },
  ],
  cierre: { lineas: [{ t: "Diplomatura en", estilo: "fuerte", tam: 64 }, { t: "Medicina Estética", estilo: "serifNeon", tam: 104 }], sub: "Universidad Kennedy · 2026" },
};

// Prácticos del día 2 (10/12): fotos del fotógrafo (p = numeradas, g = verticales editadas) y tomas de su reel (rl01, sin su audio).
export const practicosDia2: MontajeConfig = {
  ...base,
  id: "KennedyPracticos2",
  titulo: "kennedy-practicos-dia-2",
  tramos: [
    { dur: 2.5, tomas: [{ clip: "rl01", desde: 0.15 }], titulo: { lineas: [{ t: "Prácticos", estilo: "fuerte", tam: 96 }, { t: "Día 2", estilo: "serifNeon", tam: 200 }], y: 1250, at: 0.2 } },
    { dur: 1.8, tomas: [{ foto: "g07", mov: "in" }] },
    { dur: 1.6, tomas: [{ clip: "rl01", desde: 2.9 }] },
    { dur: 2.2, tomas: [{ foto: "g36", mov: "in", foco: { x: 0.5, y: 0.3 } }], titulo: { lineas: [{ t: "Manos a", estilo: "fuerte", tam: 90 }, { t: "la obra", estilo: "serifNeon", tam: 150 }], y: 1250 } },
    { dur: 1.3, tomas: [{ clip: "rl01", desde: 26.95 }] },
    { dur: 1.9, tomas: [{ foto: "g20", mov: "out" }] },
    { dur: 1.6, tomas: [{ clip: "rl01", desde: 28.4 }], titulo: { lineas: [{ t: "Técnica", estilo: "contorno", tam: 120 }, { t: "y precisión", estilo: "chico" }], y: 760 } },
    { dur: 1.8, tomas: [{ foto: "g11", mov: "in" }] },
    { dur: 2.2, tomas: [{ clip: "rl01", desde: 31.65 }] },
    { dur: 1.6, tomas: [{ foto: "g29", mov: "in" }] },
    { dur: 1.4, tomas: [{ clip: "rl01", desde: 39.7 }] },
    { dur: 2.0, tomas: [{ foto: "g03", mov: "out", foco: { x: 0.5, y: 0.3 } }] },
    { dur: 1.6, tomas: [{ clip: "rl01", desde: 41.3 }], titulo: { lineas: [{ t: "Aprender", estilo: "fuerte", tam: 90 }, { t: "haciendo", estilo: "serifNeon", tam: 150 }], y: 1250 } },
    { dur: 1.8, tomas: [{ foto: "g12", mov: "in" }] },
    { dur: 1.9, tomas: [{ clip: "rl01", desde: 51.0 }] },
    { dur: 1.8, tomas: [{ foto: "p049", mov: "izq" }] },
    { dur: 1.8, tomas: [{ clip: "rl01", desde: 53.1 }] },
    { dur: 1.8, tomas: [{ foto: "g05", mov: "in" }] },
    { dur: 1.8, tomas: [{ clip: "rl01", desde: 55.05 }] },
    { dur: 1.8, tomas: [{ foto: "g33", mov: "out" }] },
    { dur: 1.4, tomas: [{ clip: "rl01", desde: 60.95 }] },
    { dur: 2.2, tomas: [{ foto: "g37", mov: "in" }], titulo: { lineas: [{ t: "Un gran", estilo: "fuerte", tam: 84 }, { t: "equipo", estilo: "serifNeon", tam: 160 }], y: 1250 } },
    { dur: 2.0, tomas: [{ clip: "rl01", desde: 65.75 }] },
  ],
  cierre: { lineas: [{ t: "Diplomatura en", estilo: "fuerte", tam: 64 }, { t: "Medicina Estética", estilo: "serifNeon", tam: 104 }], sub: "Universidad Kennedy · 2026" },
};

export const practicosDia3: MontajeConfig = {
  ...base,
  id: "KennedyPracticos3",
  titulo: "kennedy-practicos-dia-3",
  tramos: [
    { dur: 2.6, tomas: [{ clip: "cv04-lento", desde: 2 }], titulo: { lineas: [{ t: "Prácticos", estilo: "fuerte", tam: 96 }, { t: "Día 3", estilo: "serifNeon", tam: 200 }], y: 1250, at: 0.2 } },
    { dur: 2.0, tomas: [{ foto: "c01", mov: "in", foco: { x: 0.45, y: 0.4 } }] },
    { dur: 2.6, tomas: [{ clip: "cv14-lento", desde: 6 }], titulo: { lineas: [{ t: "Tecnología", estilo: "neon", tam: 110 }, { t: "en vivo", estilo: "chico" }], y: 760 } },
    { dur: 2.0, tomas: [{ foto: "c24", mov: "in", foco: { x: 0.4, y: 0.45 } }] },
    { dur: 2.4, tomas: [{ clip: "cv05-lento", desde: 1 }] },
    { dur: 2.0, tomas: [{ foto: "c12", mov: "izq" }] },
    { dur: 2.6, tomas: [{ clip: "cv07-lento", desde: 3 }], titulo: { lineas: [{ t: "LP-HIFU", estilo: "contorno", tam: 130 }, { t: "ultrasonido focalizado de alta intensidad", estilo: "chico", tam: 40 }, { t: "de pulsos largos", estilo: "chico", tam: 40 }], y: 1250 } },
    { dur: 2.0, tomas: [{ foto: "c04", mov: "out" }] },
    { dur: 2.4, tomas: [{ clip: "cv09-lento", desde: 8 }] },
    { dur: 2.0, tomas: [{ foto: "c16", mov: "in" }] },
    { dur: 2.4, tomas: [{ clip: "cv06-lento", desde: 4 }], titulo: { lineas: [{ t: "Aprender", estilo: "fuerte", tam: 90 }, { t: "haciendo", estilo: "serifNeon", tam: 150 }], y: 1250 } },
    { dur: 2.0, tomas: [{ foto: "c08", mov: "der" }] },
    { dur: 2.0, tomas: [{ foto: "c35", mov: "in", foco: { x: 0.45, y: 0.5 } }] },
    { dur: 2.4, tomas: [{ clip: "cv16-lento", desde: 6 }] },
    { dur: 2.0, tomas: [{ foto: "c26", mov: "izq" }] },
    { dur: 2.0, tomas: [{ foto: "c02", mov: "out" }] },
    { dur: 2.6, tomas: [{ clip: "cv18-lento", desde: 4 }], titulo: { lineas: [{ t: "Un gran", estilo: "fuerte", tam: 84 }, { t: "equipo", estilo: "serifNeon", tam: 160 }], y: 1250 } },
  ],
  cierre: { lineas: [{ t: "Diplomatura en", estilo: "fuerte", tam: 64 }, { t: "Medicina Estética", estilo: "serifNeon", tam: 104 }], sub: "Universidad Kennedy · 2026" },
};

// Las palabras de la egresada en el acto (no hay música: solo su voz, aplausos y efectos).
const hab = { x: 0.62, y: 0.42 }; // dónde está la oradora en el cuadro
const dis = (desde: number, hasta: number, texto: string, extra: Partial<{ tomas: any[]; titulo: any }> = {}) => ({
  voz: { src: "dv06.wav", desde, hasta, texto },
  tomas: extra.tomas ?? [{ clip: "dv06", desde, foco: hab, mov: "in" as const }],
  ...(extra.titulo ? { titulo: extra.titulo } : {}),
});
export const discurso: MontajeConfig = {
  ...base,
  id: "KennedyDiscurso",
  titulo: "kennedy-palabras-de-egresada",
  tramos: [
    {
      voz: { src: "dv04.wav", desde: 7.0, hasta: 9.6, texto: "", subtitulos: false },
      tomas: [{ clip: "dv04", desde: 7.0, mov: "in" }],
      titulo: { lineas: [{ t: "Unas palabras", estilo: "fuerte", tam: 92 }, { t: "para Pao", estilo: "serifNeon", tam: 170 }], y: 1150, at: 0.15 },
    },
    dis(0.1, 6.0, "Siempre estuvo predispuesta a organizar las clínicas, los pacientes y los teóricos,"),
    dis(6.0, 9.5, "atenta a cada consulta, incluso los fines de semana, con mucha dedicación y compromiso."),
    dis(9.5, 13.5, "Paola, a quien llamamos Pao, supo ganarse nuestro cariño", {
      tomas: [{ clip: "dv06", desde: 9.5, dur: 1.7, foco: hab, mov: "in" }, { foto: "k01", mov: "in", foco: { x: 0.5, y: 0.45 } }],
    }),
    dis(13.5, 18.0, "por su gran calidad humana, generosidad, paciencia y buen trato."),
    dis(18.0, 22.0, "Así supo transmitir sus conocimientos y transitar juntos el aprendizaje,"),
    dis(22.0, 25.0, "brindándonos confianza en cada paso."),
    dis(25.0, 30.8, "Quiero agradecer a mi familia, que me apoyó durante todo este tiempo."),
    dis(41.0, 45.0, "Quiero demostrarles que con esfuerzo, dedicación y estudio, todo se puede."),
    dis(45.0, 50.0, "En lo personal, esta diplomatura fue mi impulso en la estética: aprendí mucho y quedé muy conforme y satisfecha."),
    dis(50.0, 55.0, "Me siento feliz de haber dado este nuevo paso en mi carrera profesional,"),
    dis(55.0, 58.5, "de haber conocido este grupo tan lindo de personas"),
    dis(58.5, 63.2, "y deseo que sea el comienzo de una nueva etapa de éxitos para todos."),
    { voz: { src: "dv06.wav", desde: 63.2, hasta: 65.6, texto: "", subtitulos: false }, tomas: [{ clip: "dv06", desde: 63.2, foco: hab, mov: "out" }] },
    {
      voz: { src: "dv04.wav", desde: 0.0, hasta: 4.2, texto: "", subtitulos: false },
      tomas: [{ clip: "dv04", desde: 0.0 }],
      titulo: { lineas: [{ t: "¡Felicitaciones!", estilo: "serifNeon", tam: 130 }], y: 1250, at: 0.4 },
    },
    { voz: { src: "dv04.wav", desde: 13.0, hasta: 16.0, texto: "", subtitulos: false }, tomas: [{ clip: "dv04", desde: 13.0, mov: "in" }] },
  ],
  cierre: { lineas: [{ t: "Diplomatura en", estilo: "fuerte", tam: 64 }, { t: "Medicina Estética", estilo: "serifNeon", tam: 104 }], sub: "Universidad Kennedy · 2026" },
};

// Acto de colación: presentación, palabras del rector (con la mención a la directora) y la entrega.
export const colacion: MontajeConfig = {
  ...base,
  id: "KennedyColacion",
  titulo: "kennedy-acto-de-colacion",
  tramos: [
    {
      voz: { src: "kv05.wav", desde: 0.0, hasta: 3.3, texto: "…de la Diplomatura de Medicina Estética y Regenerativa." },
      tomas: [{ clip: "kv05", desde: 0.0, mov: "in" }],
      titulo: { lineas: [{ t: "Acto de", estilo: "fuerte", tam: 96 }, { t: "colación", estilo: "serifNeon", tam: 190 }], y: 700, at: 0.1 },
    },
    {
      voz: { src: "kv04.wav", desde: 0.0, hasta: 8.45, texto: "Agradecemos la presencia de las autoridades universitarias, docentes, graduados, familiares y amigos que hoy nos están acompañando." },
      tomas: [{ clip: "kv08", desde: 0.0, dur: 3.4, mov: "in" }, { clip: "kv05", desde: 5.0, mov: "in", foco: { x: 0.65, y: 0.4 } }],
    },
    {
      voz: { src: "kv03.wav", desde: 62.9, hasta: 70.45, texto: "Desde la Universidad, el orgullo de que ustedes hayan culminado esto, que estimo va a ser un salto profesional muy importante." },
      tomas: [{ clip: "kv03", desde: 62.9, mov: "in" }],
      titulo: { lineas: [{ t: "Palabras", estilo: "chico" }, { t: "del rector", estilo: "neon", tam: 110 }], y: 700, at: 0.2, dur: 2.6 },
    },
    {
      voz: { src: "kv03.wav", desde: 71.6, hasta: 80.4, texto: "Ustedes a sus conocimientos están agregando esta acreditación, y estoy seguro que van a poder estar aprovechándola." },
      tomas: [{ clip: "kv03", desde: 71.6, dur: 4.6, mov: "out" }, { clip: "kv07", desde: 0.0, dur: 2.0, mov: "in" }, { clip: "kv02", desde: 0.0, mov: "in" }],
    },
    {
      voz: { src: "kv03.wav", desde: 85.4, hasta: 93.45, texto: "En estética es una formación continua. Estas temáticas cambian permanentemente," },
      tomas: [{ clip: "kv03", desde: 85.4, mov: "in" }],
    },
    {
      voz: { src: "kv03.wav", desde: 93.45, hasta: 100.7, texto: "y tienen una directora que sabe de eso, porque participa permanentemente de varios congresos." },
      tomas: [{ clip: "kv03", desde: 93.45, dur: 3.0, mov: "in" }, { foto: "k01", mov: "in", foco: { x: 0.5, y: 0.45 } }],
      titulo: { lineas: [{ t: "Dra. Paola", estilo: "fuerte", tam: 90 }, { t: "Limbozzi", estilo: "serifNeon", tam: 160 }], y: 700, at: 3.3 },
    },
    {
      voz: { src: "dv04.wav", desde: 0.0, hasta: 4.2, texto: "", subtitulos: false },
      tomas: [{ clip: "dv04", desde: 0.0 }],
      titulo: { lineas: [{ t: "Entrega de", estilo: "fuerte", tam: 84 }, { t: "diplomas", estilo: "serifNeon", tam: 170 }], y: 1250, at: 0.3 },
    },
    { voz: { src: "dv04.wav", desde: 7.0, hasta: 10.0, texto: "", subtitulos: false }, tomas: [{ clip: "dv04", desde: 7.0, mov: "in" }] },
    { voz: { src: "dv04.wav", desde: 13.0, hasta: 16.0, texto: "", subtitulos: false }, tomas: [{ clip: "dv04", desde: 13.0, mov: "out" }], titulo: { lineas: [{ t: "¡Felicitaciones,", estilo: "neon", tam: 100 }, { t: "egresados!", estilo: "serifNeon", tam: 150 }], y: 1250, at: 0.3 } },
  ],
  cierre: { lineas: [{ t: "Diplomatura en", estilo: "fuerte", tam: 64 }, { t: "Medicina Estética", estilo: "serifNeon", tam: 104 }], sub: "Universidad Kennedy · 2026" },
};

// El discurso de Paola en el acto (selección de frases, con subtítulos y sin música).
// pv01_20 es el video del atril recortado desde el segundo 20 del original; pv01.wav es el audio completo.
const pao = (desde: number, hasta: number, texto: string, foco: { x: number; y: number }, corte?: { toma: any; en: number; dur: number }) => {
  const clip = (d: number, dur?: number) => ({ clip: "pv01_20", desde: d - 20, foco, mov: "in" as const, ...(dur ? { dur } : {}) });
  const tomas = corte
    ? [clip(desde, corte.en), { ...corte.toma, dur: corte.dur }, clip(desde + corte.en + corte.dur)]
    : [clip(desde)];
  return { voz: { src: "pv01.wav", desde, hasta, texto }, tomas };
};
const f1 = { x: 0.55, y: 0.36 };
const f2 = { x: 0.6, y: 0.1 };
const f3 = { x: 0.68, y: 0 };
export const discursoPaola: MontajeConfig = {
  ...base,
  id: "KennedyDiscursoPaola",
  titulo: "kennedy-discurso-de-paola",
  tramos: [
    {
      ...pao(23.95, 28.85, "Porque hoy no estamos hablando simplemente de una diplomatura: hoy estamos haciendo historia.", f1),
      titulo: { lineas: [{ t: "Mi", estilo: "fuerte", tam: 96 }, { t: "discurso", estilo: "serifNeon", tam: 180 }], y: 1150, at: 0.1, dur: 2.6 },
    },
    pao(29.5, 34.6, "Ustedes son la primera camada de Medicina Estética de la Universidad Kennedy.", f1),
    pao(35.25, 43.05, "Los primeros en confiar y acompañarme en este proyecto, que nació de un gran sueño y que hoy se convirtió en una maravillosa realidad.", f1, { toma: { foto: "p148", mov: "izq" }, en: 3.0, dur: 2.8 }),
    pao(43.75, 48.75, "Durante estos meses fuimos más que docentes y alumnos: construimos una pequeña familia.", f1, { toma: { foto: "p107", mov: "der" }, en: 1.8, dur: 2.6 }),
    pao(69.55, 73.85, "Cada uno, con su personalidad, hizo que esta primera camada fuera absolutamente irrepetible.", f1, { toma: { foto: "p098", mov: "in", foco: { x: 0.5, y: 0.3 } }, en: 1.4, dur: 2.2 }),
    pao(75.0, 83.6, "Estoy inmensamente orgullosa de ustedes, no solamente por los profesionales en los que se están convirtiendo, sino por las maravillosas personas que son.", f1, { toma: { foto: "p164", mov: "in", foco: { x: 0.5, y: 0.3 } }, en: 4.6, dur: 2.6 }),
    pao(109.6, 117.2, "Y especialmente a mis hijitos, por su paciencia, su amor incondicional y por comprender tantas horas en las que mamá no pudo estar presente.", f2, { toma: { foto: "p169", mov: "in", foco: { x: 0.5, y: 0.35 } }, en: 2.2, dur: 3.2 }),
    pao(122.55, 133.25, "Y a ustedes, mis queridos alumnos, quiero pedirles algo: no se detengan acá. Estudien, investiguen, atrévanse y nunca pierdan la humildad.", f2, { toma: { foto: "g20", mov: "in" }, en: 5.0, dur: 2.6 }),
    pao(136.6, 147.0, "Que la ciencia sea siempre su fundamento, que la ética guíe sus decisiones y que la seguridad de sus pacientes siempre esté por encima de todo.", f2, { toma: { foto: "g11", mov: "in" }, en: 4.2, dur: 2.4 }),
    pao(148.4, 151.6, "Fundamentalmente, nunca pierdan la sensibilidad humana.", f2),
    pao(205.95, 215.15, "Hoy ustedes se llevan un diploma, pero yo me llevo algo que no se puede enmarcar ni colgar en la pared: su cariño y el enorme privilegio de haber sido su directora.", f3, { toma: { foto: "p133", mov: "der" }, en: 2.4, dur: 2.8 }),
    pao(224.5, 229.05, "Chicos: lo que se sueña se construye, y lo que se construye se logra. Ahora sí…", f3),
    {
      voz: { src: "pv01.wav", desde: 229.65, hasta: 235.0, texto: "", subtitulos: false },
      tomas: [{ clip: "pv01_20", desde: 209.65, dur: 2.4, foco: f3, mov: "out" }, { foto: "p172", mov: "in", foco: { x: 0.5, y: 0.3 } }],
      titulo: { lineas: [{ t: "¡Felicitaciones!", estilo: "serifNeon", tam: 130 }], y: 1250, at: 0.3 },
    },
  ],
  cierre: { lineas: [{ t: "Diplomatura en", estilo: "fuerte", tam: 64 }, { t: "Medicina Estética", estilo: "serifNeon", tam: 104 }], sub: "Universidad Kennedy · Primera camada 2026" },
};

export const KENNEDY = [practicosDia1, practicosDia2, practicosDia3, discurso, colacion, discursoPaola];
