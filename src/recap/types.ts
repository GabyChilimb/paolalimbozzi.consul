// Recap del año: una sucesión de escenas de motion graphics con fotos y clips.
// Sin voz ni música: solo efectos de sonido suaves.

export type Media = {
  foto?: string; // nombre en public/recap/fotos (sin .jpg)
  clip?: string; // nombre en public/recap/clips, o ruta en public/ con "/" (sin .mp4)
  desde?: number; // segundo del clip donde arranca
  vel?: number; // velocidad del clip (0.6 = cámara lenta)
  foco?: [number, number]; // punto de interés 0–1 (encuadre y zoom)
};

type Base = { dur: number; fondo?: string };

export type Escena = Base &
  (
    | { tipo: "intro"; sup: string; anio: string; sub: string; foto: string }
    | { tipo: "palabra"; sup: string; palabra: string; sub?: string }
    | { tipo: "numero"; sup?: string; numero: number; prefijo?: string; sufijo?: string; texto: string; fotos?: string[] }
    | { tipo: "mosaico"; fotos: string[]; sup?: string; titulo: string }
    | { tipo: "top"; titulo: string; items: { t: string; sub?: string; foto?: string }[] }
    | { tipo: "pantalla"; media: Media; sup?: string; titulo: string; sub?: string; neon?: boolean; arriba?: boolean }
    | { tipo: "polaroids"; fotos: string[]; sup?: string; titulo: string; sub?: string }
    | { tipo: "cierre"; lineas: string[]; sub: string }
  );

export type RecapConfig = {
  id: string;
  titulo: string; // nombre de archivo
  handle: string;
  acento: string;
  acento2: string;
  fondos: string[]; // colores de fondo que se van alternando
  escenas: Escena[];
  sfxScale?: number;
};
