import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, WIDTH } from "../Bioestimuladores/theme";
import { makeTimeline } from "../lib/timeline";
import { consul1 } from "./configs/consul-1";
import { consul2 } from "./configs/consul-2";
import { consul3 } from "./configs/consul-3";
import { consul4 } from "./configs/consul-4";
import { consul5 } from "./configs/consul-5";
import { consul6 } from "./configs/consul-6";
import { consul7 } from "./configs/consul-7";
import { consul8 } from "./configs/consul-8";
import { bruja } from "./configs/bruja";
import { miedoArrugas } from "./configs/miedo-arrugas";
import { halloween } from "./configs/halloween";
import { academyFullFace } from "./configs/academy-full-face";
import { academyLabios } from "./configs/academy-labios";
import { academyRinomodelacion } from "./configs/academy-rinomodelacion";
import { academyTecnica } from "./configs/academy-tecnica";
import { academyAntesDeIniciar } from "./configs/academy-antes-de-iniciar-un-curso";
import { academyContraccion } from "./configs/academy-contraccion-muscular";
import { academyMentoniano } from "./configs/academy-musculo-mentoniano";
import { academyFosaTemporal } from "./configs/academy-fosa-temporal";
import { academyMascara } from "./configs/academy-mascara";
import { diploMedicina } from "./configs/diplo-medicina";
import { diploOdonto } from "./configs/diplo-odonto";
import { consul5b } from "./configs/consul-5b";
import { academyCongresoBrasil } from "./configs/academy-congreso-brasil";
import { academyCongresoDia2 } from "./configs/academy-congreso-dia2";
import { vcFiestas, vcFiestasB } from "./configs/vc-fiestas";
import { vcOjeras, vcOjerasB } from "./configs/vc-ojeras";
import { vcCuello, vcCuelloB } from "./configs/vc-cuello";
import { vcOzempic, vcOzempicB } from "./configs/vc-ozempic";
import { vcMedico, vcMedicoB } from "./configs/vc-medico";
import { vcDisolver, vcDisolverB } from "./configs/vc-disolver";
import { vcSurco, vcSurcoB } from "./configs/vc-surco";
import { acActualizarse, acActualizarseB } from "./configs/ac-actualizarse";
import { acPreparado, acPreparadoB } from "./configs/ac-preparado";
import { DIC } from "./configs/dic-index";
import { END_HOLD, Reel } from "./engine/Reel";
import { ReelConfig } from "./engine/types";

export const REELS: ReelConfig[] = [consul1, consul2, consul3, consul4, consul5, consul6, consul7, consul8, bruja, miedoArrugas, halloween, academyFullFace, academyLabios, academyRinomodelacion, academyTecnica, academyAntesDeIniciar, academyContraccion, academyMentoniano, academyFosaTemporal, academyMascara, diploMedicina, diploOdonto, consul5b, academyCongresoBrasil, academyCongresoDia2, vcFiestas, vcFiestasB, vcOjeras, vcOjerasB, vcCuello, vcCuelloB, vcOzempic, vcOzempicB, vcMedico, vcMedicoB, vcDisolver, vcDisolverB, vcSurco, vcSurcoB, acActualizarse, acActualizarseB, acPreparado, acPreparadoB, ...DIC];

const ReelById: React.FC<{ id: string }> = ({ id }) => <Reel cfg={REELS.find((r) => r.id === id)!} />;

export const ReelCompositions: React.FC = () => (
  <>
    {REELS.map((cfg) => {
      const secs = makeTimeline(cfg.raw, cfg.keep).VOICE_SECONDS + 0.15 + END_HOLD;
      return (
        <Composition
          key={cfg.id}
          id={cfg.id}
          component={ReelById}
          defaultProps={{ id: cfg.id }}
          durationInFrames={Math.max(1, Math.round(secs * FPS))}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
      );
    })}
  </>
);
