import { Composition } from "remotion";
import { TitleReveal } from "../components/TitleReveal";
import { AppleTribute } from "./AppleTribute";
import { PromoVideo } from "./PromoVideo";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="AppleTribute"
        component={AppleTribute}
        durationInFrames={450}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="PromoVideo"
        component={PromoVideo}
        durationInFrames={450}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{ title: "Kerja cerdas. Satu ruang." }}
      />
      <Composition
        id="TitleReveal"
        component={TitleReveal}
        durationInFrames={90}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          title: "Halo Remotion Studio!",
          style: {
            fontSize: 80,
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            backgroundColor: "#0f172a",
          },
        }}
      />
    </>
  );
};