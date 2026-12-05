"use client";

import { Player } from "@remotion/player";
import { TitleReveal } from "../components/TitleReveal";

export default function Home() {
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
      <Player
        component={TitleReveal}
        inputProps={{ title: "Halo Remotion!" }}
        durationInFrames={90}
        compositionWidth={1280}
        compositionHeight={720}
        fps={30}
        controls
        loop
        style={{ width: "80%", maxWidth: 800 }}
      />
    </div>
  );
}