import React from "react";
import { Composition, Folder } from "remotion";
import { categoria2013 } from "./categoria2013";
import { MONTAJES } from "./congreso";
import { KENNEDY } from "./kennedy";
import { Montaje, planificar } from "./Montaje";

export const MontajeCompositions: React.FC = () => (
  <Folder name="Montajes">
    {[...MONTAJES, categoria2013, ...KENNEDY].map((cfg) => (
      <Composition
        key={cfg.id}
        id={cfg.id}
        component={Montaje}
        durationInFrames={Math.round(planificar(cfg).total * 30)}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ cfg }}
      />
    ))}
  </Folder>
);
