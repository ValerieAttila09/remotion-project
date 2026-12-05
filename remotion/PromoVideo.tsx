import { MovingWaves } from "./moving-waves.element";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  Series,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TitleReveal } from "../components/TitleReveal";

export type PromoVideoProps = {
  title: string;
};

const FeaturesScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        color: "#10243b",
        fontFamily: "Arial, Helvetica, sans-serif",
        justifyContent: "center",
        padding: 80,
      }}
    >
      <Interactive.Div
        name="Features heading"
        style={{
          fontSize: 64,
          fontWeight: 800,
          marginBottom: 44,
          textAlign: "center",
        }}
      >
        Satu ruang. Lebih banyak hasil.
      </Interactive.Div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <Interactive.Div
          name="Feature 1 - Otomatisasi"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.88)",
            borderRadius: 22,
            boxShadow: "0 16px 40px rgba(16, 36, 59, 0.12)",
            fontSize: 32,
            fontWeight: 650,
            opacity: interpolate(frame, [0.5 * fps, 0.9 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            padding: "24px 36px",
            translate: interpolate(
              frame,
              [0.5 * fps, 0.9 * fps],
              ["0px 28px", "0px 0px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              },
            ),
            width: 760,
          }}
        >
          01 - Otomatiskan tugas berulang
        </Interactive.Div>
        <Interactive.Div
          name="Feature 2 - Kolaborasi"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.88)",
            borderRadius: 22,
            boxShadow: "0 16px 40px rgba(16, 36, 59, 0.12)",
            fontSize: 32,
            fontWeight: 650,
            opacity: interpolate(frame, [2.3 * fps, 2.7 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            padding: "24px 36px",
            translate: interpolate(
              frame,
              [2.3 * fps, 2.7 * fps],
              ["0px 28px", "0px 0px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              },
            ),
            width: 760,
          }}
        >
          02 - Kolaborasi real-time
        </Interactive.Div>
        <Interactive.Div
          name="Feature 3 - Progres"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.88)",
            borderRadius: 22,
            boxShadow: "0 16px 40px rgba(16, 36, 59, 0.12)",
            fontSize: 32,
            fontWeight: 650,
            opacity: interpolate(frame, [4.1 * fps, 4.5 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            padding: "24px 36px",
            translate: interpolate(
              frame,
              [4.1 * fps, 4.5 * fps],
              ["0px 28px", "0px 0px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              },
            ),
            width: 760,
          }}
        >
          03 - Pantau progres dalam satu dashboard
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};

export const PromoVideo = ({ title }: PromoVideoProps) => {
  const { fps } = useVideoConfig();

  return (
    <>
      <MovingWaves
        durationInFrames={450}
        name="Promo background - Moving Waves"
        from={0}
        style={{ position: "absolute" }}
      />
      <AbsoluteFill style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
        <Series>
          <Series.Sequence
            name="Adegan 1 - Pembuka"
            durationInFrames={5 * fps}
          >
            <AbsoluteFill
              style={{
                alignItems: "center",
                color: "#10243b",
                justifyContent: "center",
                padding: 80,
                textAlign: "center",
              }}
            >
              <TitleReveal
                title={title}
                durationInFrames={20}
                style={{ fontSize: 78, fontWeight: 800, lineHeight: 1.1 }}
              />
              <Interactive.Div
                name="Opening tagline"
                style={{
                  color: "#294b68",
                  fontSize: 30,
                  marginTop: 26,
                }}
              >
                Alat kerja digital untuk tim yang ingin maju.
              </Interactive.Div>
            </AbsoluteFill>
          </Series.Sequence>
          <Series.Sequence
            name="Adegan 2 - Fitur"
            durationInFrames={10 * fps}
          >
            <FeaturesScene />
          </Series.Sequence>
        </Series>
      </AbsoluteFill>
    </>
  );
};
