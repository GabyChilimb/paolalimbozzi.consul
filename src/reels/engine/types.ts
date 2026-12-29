import { Segment } from "../../lib/timeline";

// Un momento del video: segundos del ORIGINAL, o una palabra que dice Paola.
export type Anchor = number | { word: string; after?: number; offset?: number };

// Texto con partes destacadas: { em } va en el color/estilo de acento.
export type Part = string | { em: string };

export type Callout =
  // Frase enorme al centro, oscurece el video y hace zoom de énfasis.
  | { kind: "big"; at: Anchor; to?: Anchor; parts: Part[]; eyebrow?: string }
  // Pantalla completa de motion graphics (tapa el video; la voz sigue).
  | { kind: "full"; at: Anchor; to?: Anchor; eyebrow?: string; parts: Part[]; sub?: string; big?: string }
  // Tarjeta en la parte superior.
  | { kind: "card"; at: Anchor; to?: Anchor; eyebrow?: string; parts: Part[]; sub?: string }
  // Sello girado (NO, OJO, CLAVE…).
  | { kind: "stamp"; at: Anchor; to?: Anchor; text: string; icon?: "check" | "cross" | "alert" | "heart" | "star" }
  // Lista de ítems que entran uno a uno.
  | { kind: "list"; at: Anchor; to?: Anchor; title?: Part[]; items: { text: string; at: Anchor }[] }
  // Número grande con etiqueta.
  | { kind: "number"; at: Anchor; to?: Anchor; value: string; label: string }
  // Cita con comillas.
  | { kind: "quote"; at: Anchor; to?: Anchor; parts: Part[] }
  // Zócalo con nombre o dato (sobre el pecho).
  | { kind: "lower"; at: Anchor; to?: Anchor; eyebrow: string; parts: Part[]; sub?: string }
  // Comparación A vs B.
  | { kind: "versus"; at: Anchor; to?: Anchor; left: string; right: string; rightAt?: Anchor; good?: "left" | "right" }
  // Nota manuscrita en papel (estilo IG "anotador").
  | { kind: "note"; at: Anchor; to?: Anchor; parts: Part[] }
  // Círculo/mira sobre la cara (x, y en px del cuadro 1080×1920).
  | { kind: "target"; at: Anchor; to?: Anchor; x: number; y: number; label: string };

export type StickerKind = "bandera-brasil" | "bandera-corea" | "bandera-argentina" | "avion";

export type StyleName = "clinica" | "editorial" | "pop" | "noche" | "anotador" | "academia" | "bruja" | "calido" | "kennedy";

export type ReelConfig = {
  id: string; // id de la composición en Remotion
  title: string; // nombre del archivo final
  dir: string; // carpeta en public/reels
  style: StyleName;
  // Ajustes de color/tipografía sobre el estilo base (para variar entre videos).
  lookOverride?: Record<string, unknown>;
  face?: { x: number; y: number }; // origen de los zooms, en % del cuadro
  // Posición vertical (px) de las zonas de gráficos si la cara queda en el medio.
  zones?: { hook?: number; top?: number };
  handle: string;
  // Cuenta personal: foto de perfil y "Nombre | Rubro" (si falta, va el monograma PL).
  profile?: { name: string; photo: string };
  raw: Segment[];
  keep: [number, number][];
  keywords?: string[]; // palabras que se colorean en los subtítulos
  hook: { eyebrow?: string; parts: Part[]; to?: Anchor };
  callouts: Callout[];
  // Stickers animados fuera de las tarjetas (no cortan la duración de los callouts).
  stickers?: { kind: StickerKind; at: Anchor; dur?: number; pos?: { x: number; y: number } }[];
  // Tomas de apoyo a pantalla completa (la voz sigue): archivo en public/, desde qué segundo del archivo.
  broll?: { src: string; at: Anchor; to: Anchor; from?: number }[];
  cta?: { at: Anchor; kicker: string; button: string; sub?: string };
  end: { parts: Part[]; sub?: string };
  music?: { preset: string; seed?: number }; // sin música: solo voz y efectos
  sfxScale?: number; // multiplica el volumen de todos los efectos (p. ej. 0.35 = muy suaves)
  musicFile?: string; // archivo de música en la carpeta del reel (por defecto musica.m4a)
};
