import React from "react";
import { Composition, Folder } from "remotion";
import { RECAPS } from "./configs";
import { planRecap, Recap } from "./Recap";

export const RecapCompositions: React.FC = () => (
  <Folder name="Recap">
    {RECAPS.map((cfg) => (
      <Composition key={cfg.id} id={cfg.id} component={Recap} durationInFrames={Math.round(planRecap(cfg).total * 30)} fps={30} width={1080} height={1920} defaultProps={{ cfg }} />
    ))}
  </Folder>
);
