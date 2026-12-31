import { HANDLE } from "../reels/handles";
import { RecapConfig } from "./types";

// Recap 2026 para profesionales (@paolalimbozzi.academy).
export const recapAcademy: RecapConfig = {
  id: "RecapAcademy2026",
  titulo: "recap-2026-academy",
  handle: HANDLE.academy,
  acento: "#FFD166",
  acento2: "#FF4D9D",
  fondos: ["#1A1F6B", "#B0175A", "#2446E0", "#5B21B6", "#0E6E7E"],
  escenas: [
    { tipo: "intro", dur: 3.4, sup: "Recap", anio: "2026", sub: "Mi año en la Academy", foto: "a_retrato" },
    { tipo: "palabra", dur: 2.6, sup: "Mi palabra del año", palabra: "CRECIMIENTO", sub: "Así lo vivimos" },
    {
      tipo: "mosaico", dur: 3.0, sup: "2026 en fotos", titulo: "Un año a puro aprendizaje",
      fotos: ["a_cba_podio", "a_sp_bam", "a_uk_birretes", "a_al_diploma1", "a_ev_sculptra", "a_cm_banderas", "a_sp_escenario", "a_cba_salon", "a_al_clase", "a_ev_radiesse", "a_uk_grupo", "a_ev_neauvia", "a_cba_comite", "a_sp_duo", "a_al_curso", "a_ev_genuine", "a_uk_selfie", "a_cba_canalc", "a_ev_uvanza", "a_al_diploma3", "a_sp_welcome", "a_ev_allergan", "a_cm_panel", "a_poster_dipl"],
    },
    {
      tipo: "top", dur: 3.6, titulo: "Mis destinos 2026",
      items: [
        { t: "Buenos Aires", sub: "Universidad Kennedy", foto: "a_uk_selfie" },
        { t: "Córdoba", sub: "Congreso Estética Mundial", foto: "a_cba_globo" },
        { t: "São Paulo", sub: "BAM Brasil 2026", foto: "a_sp_bam" },
      ],
    },
    { tipo: "pantalla", dur: 3.0, media: { clip: "cba_escenario", desde: 0.5 }, sup: "Córdoba · septiembre", titulo: "Congreso Estética Mundial", sub: "Disertante" },
    { tipo: "polaroids", dur: 3.0, fotos: ["a_cba_comite", "a_cba_canalc", "a_cba_salon"], sup: "Estética Mundial 2026", titulo: "Miembro del comité científico" },
    { tipo: "pantalla", dur: 2.8, media: { foto: "a_cm_banderas", foco: [0.5, 0.4] }, sup: "Mayo", titulo: "Congreso Mundial de Clínica Estética", sub: "Charla: lo nuevo en medicina regenerativa" },
    { tipo: "pantalla", dur: 2.4, media: { clip: "sp_avion", desde: 0.5 }, sup: "Noviembre", titulo: "Próximo destino: São Paulo", neon: true, arriba: true },
    { tipo: "polaroids", dur: 3.0, fotos: ["a_sp_bam", "a_sp_escenario", "a_sp_duo"], sup: "18 y 19 de noviembre", titulo: "BAM Brasil 2026", sub: "Brazilian Aesthetics Meeting" },
    { tipo: "numero", dur: 3.0, sup: "Hicimos historia", numero: 1, sufijo: "ra", texto: "camada de egresados de la Diplomatura", fotos: ["a_uk_entrega", "a_uk_grupo2", "a_poster_dipl", "a_uk_selfie"] },
    { tipo: "pantalla", dur: 3.0, media: { foto: "a_uk_birretes", foco: [0.5, 0.3] }, sup: "Universidad Kennedy", titulo: "Diplomatura en Medicina Estética y Regenerativa", neon: true },
    { tipo: "pantalla", dur: 2.6, media: { clip: "kennedy/clips/av12", desde: 1 }, sup: "Prácticos", titulo: "Aprender haciendo" },
    { tipo: "polaroids", dur: 3.0, fotos: ["a_al_diploma1", "a_al_cert", "a_al_diploma3", "a_al_diploma4"], sup: "Alumnos", titulo: "Cada certificado, un orgullo" },
    {
      tipo: "mosaico", dur: 3.0, sup: "Gracias", titulo: "A las empresas que confiaron en mis proyectos",
      fotos: ["a_ev_sculptra", "a_ev_radiesse", "a_ev_neauvia", "a_ev_genuine", "a_ev_uvanza", "a_ev_allergan", "a_ev_bas", "a_ev_neauvia2", "a_ev_radiesse2", "a_ev_pallineo", "a_ev_sculptra2", "a_ev_simposio"],
    },
    { tipo: "pantalla", dur: 2.6, media: { clip: "cba_salon" }, titulo: "Y a cada colega que eligió aprender conmigo" },
    { tipo: "cierre", dur: 3.6, lineas: ["Gracias", "Nos vemos en 2027"], sub: "Paola Limbozzi Academy" },
  ],
};

// Recap 2026 para pacientes (@dra.paolalimbozzi).
export const recapConsul: RecapConfig = {
  id: "RecapConsul2026",
  titulo: "recap-2026-consul",
  handle: HANDLE.consul,
  acento: "#FFE066",
  acento2: "#4DEBFF",
  fondos: ["#0E8A96", "#D23C77", "#6D35E0", "#0E4D64", "#E0573A"],
  escenas: [
    { tipo: "intro", dur: 3.4, sup: "Recap", anio: "2026", sub: "Mi año en el consultorio", foto: "c_retrato_azul" },
    {
      tipo: "mosaico", dur: 3.0, sup: "2026 en fotos", titulo: "Un año cuidando tu piel",
      fotos: ["c_trat1", "c_pac1", "c_trat2", "c_trat3", "c_sesion_traje", "c_trat4", "c_pac2", "c_trat5", "c_trat6", "c_logo", "c_trat7", "c_trat8", "c_pac3", "c_trat9", "c_trat10", "c_encaje", "c_trat11", "c_pac4", "c_trat12", "c_trat13", "c_equipo2", "c_trat14", "c_trat15", "c_trat16"],
    },
    { tipo: "pantalla", dur: 2.8, media: { foto: "c_jeringa", foco: [0.5, 0.3] }, sup: "Medicina estética", titulo: "Resultados naturales", sub: "con mirada regenerativa" },
    {
      tipo: "top", dur: 3.8, titulo: "Los temas del año",
      items: [
        { t: "Celulitis", foto: "c_trat3" },
        { t: "Hilos tensores", foto: "c_trat10" },
        { t: "Papada", foto: "c_trat5" },
        { t: "Miedo a las arrugas", foto: "c_trat9" },
        { t: "Bioestimuladores", foto: "c_trat2" },
      ],
    },
    { tipo: "polaroids", dur: 3.0, fotos: ["c_trat4", "c_trat7", "c_trat13"], sup: "Manos a la obra", titulo: "Cada paciente, un plan a medida" },
    { tipo: "pantalla", dur: 2.8, media: { foto: "c_equipo", foco: [0.5, 0.4] }, sup: "Equipo", titulo: "Un equipo que te acompaña", arriba: true },
    { tipo: "pantalla", dur: 2.6, media: { foto: "c_logo", foco: [0.5, 0.35] }, sup: "Consultorio", titulo: "Tu lugar", neon: true },
    { tipo: "polaroids", dur: 3.0, fotos: ["c_pac1", "c_pac3", "c_pac4", "c_pac5"], sup: "Gracias", titulo: "Por elegirme y confiar" },
    { tipo: "numero", dur: 3.0, sup: "Hicimos historia", numero: 1, sufijo: "ra", texto: "camada de egresados de mi Diplomatura", fotos: ["a_uk_birretes", "a_uk_selfie"] },
    { tipo: "pantalla", dur: 2.4, media: { clip: "sp_avion", desde: 0.5 }, sup: "Córdoba · São Paulo", titulo: "Y viajamos para seguir aprendiendo", neon: true, arriba: true },
    { tipo: "polaroids", dur: 3.0, fotos: ["a_cba_podio", "a_sp_bam", "a_sp_selfie"], sup: "Congresos 2026", titulo: "Para traerte lo último" },
    { tipo: "pantalla", dur: 2.8, media: { foto: "c_navidad", foco: [0.5, 0.3] }, sup: "Diciembre", titulo: "¡Felices fiestas!", neon: true },
    { tipo: "cierre", dur: 3.6, lineas: ["Gracias", "Nos vemos en 2027"], sub: "Dra. Paola Limbozzi · Medicina estética" },
  ],
};

export const RECAPS = [recapAcademy, recapConsul];
