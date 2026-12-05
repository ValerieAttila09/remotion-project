"use client";

import type { CSSProperties } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

type TitleRevealProps = {
  title: string;
  durationInFrames?: number;
  style?: CSSProperties;
};

export const TitleReveal = ({
  title,
  durationInFrames = 20,
  style,
}: TitleRevealProps) => {
  const frame = useCurrentFrame();

  return (
    <h1
      style={{
        margin: 0,
        ...style,
        opacity: interpolate(frame, [0, durationInFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        scale: interpolate(frame, [0, durationInFrames], [0.85, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          output: "perceptual-scale",
        }),
      }}
    >
      {title}
    </h1>
  );
};
