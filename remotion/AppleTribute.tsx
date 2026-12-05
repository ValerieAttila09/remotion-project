import { loadFont } from "@remotion/google-fonts/Inter";
import {
  Audio,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  AbsoluteFill,
  Interactive,
  staticFile,
} from "remotion";
import {
  linearTiming,
  TransitionSeries,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

const inter = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const SnapWord = ({
  word,
  name,
  backgroundColor,
  color,
}: {
  word: string;
  name: string;
  backgroundColor: string;
  color: string;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        backgroundColor,
        color,
        fontFamily: inter.fontFamily,
        justifyContent: "center",
      }}
    >
      <Interactive.Div
        name={name}
        style={{
          fontSize: 144,
          fontWeight: 700,
          letterSpacing: "-0.07em",
          lineHeight: 1,
          opacity: interpolate(frame, [0, 3], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(
            spring({
              frame,
              fps,
              config: {
                damping: 16,
                mass: 0.5,
                overshootClamping: true,
                stiffness: 360,
              },
              durationInFrames: 9,
            }),
            [0, 1],
            [0.72, 1],
          ),
        }}
      >
        {word}
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const KineticTypographyScene = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Think" durationInFrames={22}>
      <SnapWord
        word="Think."
        name="Think word"
        backgroundColor="#000000"
        color="#FFFFFF"
      />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="Design" durationInFrames={22}>
      <SnapWord
        word="Design."
        name="Design word"
        backgroundColor="#F5F5F7"
        color="#1D1D1F"
      />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="Create" durationInFrames={22}>
      <SnapWord
        word="Create."
        name="Create word"
        backgroundColor="#000000"
        color="#FFFFFF"
      />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="Innovate" durationInFrames={36}>
      <SnapWord
        word="Innovate."
        name="Innovate word"
        backgroundColor="#F5F5F7"
        color="#1D1D1F"
      />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

const PowerSimplicityScene = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        backgroundColor: "#000000",
        fontFamily: inter.fontFamily,
        justifyContent: "center",
      }}
    >
      <Interactive.Div
        name="Power meets simplicity"
        style={{
          backgroundImage:
            "linear-gradient(110deg, #F5F5F7 12%, #B8C6D9 52%, #70A9E8 100%)",
          backgroundClip: "text",
          color: "transparent",
          fontSize: 82,
          fontWeight: 600,
          letterSpacing: "-0.03em",
          lineHeight: 1.05,
          opacity: interpolate(frame, [0, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [0, 32], [0.94, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
          textAlign: "center",
          width: 1100,
          WebkitBackgroundClip: "text",
        }}
      >
        Power meets simplicity.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const BentoGridScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        backgroundColor: "#000000",
        color: "#F5F5F7",
        display: "flex",
        fontFamily: inter.fontFamily,
        justifyContent: "center",
      }}
    >
      <div
        style={{
          display: "grid",
          gap: 20,
          gridTemplateColumns: "1.2fr 0.8fr",
          gridTemplateRows: "1fr 1fr",
          height: 440,
          width: 1080,
        }}
      >
        <Interactive.Div
          name="Apple Silicon card"
          style={{
            alignItems: "flex-start",
            backdropFilter: "blur(18px)",
            backgroundColor: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 28,
            display: "flex",
            flexDirection: "column",
            gridColumn: "1",
            gridRow: "1",
            justifyContent: "center",
            opacity: interpolate(frame, [8, 24], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            padding: 36,
            scale: spring({
              frame: frame - 8,
              fps,
              config: {
                damping: 200,
                mass: 0.8,
                overshootClamping: true,
                stiffness: 180,
              },
              durationInFrames: 30,
            }),
          }}
        >
          <div
            style={{
              color: "#A7C7F5",
              fontSize: 36,
              fontWeight: 650,
              letterSpacing: "-0.04em",
            }}
          >
            Apple Silicon
          </div>
          <div style={{ color: "#B8B8C0", fontSize: 22, marginTop: 16 }}>
            Kecepatan tanpa batas
          </div>
        </Interactive.Div>
        <Interactive.Div
          name="Seamless Ecosystem card"
          style={{
            alignItems: "flex-start",
            backdropFilter: "blur(18px)",
            backgroundColor: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 28,
            display: "flex",
            flexDirection: "column",
            gridColumn: "2",
            gridRow: "1 / 3",
            justifyContent: "center",
            opacity: interpolate(frame, [28, 44], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            padding: 36,
            scale: spring({
              frame: frame - 28,
              fps,
              config: {
                damping: 200,
                mass: 0.8,
                overshootClamping: true,
                stiffness: 180,
              },
              durationInFrames: 30,
            }),
          }}
        >
          <div
            style={{
              color: "#A7C7F5",
              fontSize: 36,
              fontWeight: 650,
              letterSpacing: "-0.04em",
            }}
          >
            Seamless Ecosystem
          </div>
          <div style={{ color: "#B8B8C0", fontSize: 22, marginTop: 16 }}>
            Semua perangkat menyatu
          </div>
        </Interactive.Div>
        <Interactive.Div
          name="Built-in Privacy card"
          style={{
            alignItems: "flex-start",
            backdropFilter: "blur(18px)",
            backgroundColor: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 28,
            display: "flex",
            flexDirection: "column",
            gridColumn: "1",
            gridRow: "2",
            justifyContent: "center",
            opacity: interpolate(frame, [48, 64], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            padding: 36,
            scale: spring({
              frame: frame - 48,
              fps,
              config: {
                damping: 200,
                mass: 0.8,
                overshootClamping: true,
                stiffness: 180,
              },
              durationInFrames: 30,
            }),
          }}
        >
          <div
            style={{
              color: "#A7C7F5",
              fontSize: 36,
              fontWeight: 650,
              letterSpacing: "-0.04em",
            }}
          >
            Built-in Privacy
          </div>
          <div style={{ color: "#B8B8C0", fontSize: 22, marginTop: 16 }}>
            Data Anda tetap milik Anda
          </div>
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};

const DesignedInCaliforniaScene = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        backgroundColor: "#000000",
        color: "#F5F5F7",
        display: "flex",
        flexDirection: "column",
        fontFamily: inter.fontFamily,
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <Interactive.Div
        name="Designed by Apple title"
        style={{
          fontSize: 84,
          fontWeight: 600,
          letterSpacing: "-0.055em",
          lineHeight: 1.05,
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [0, 42], [1.08, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        Designed by Apple.
      </Interactive.Div>
      <Interactive.Div
        name="In California subtitle"
        style={{
          color: "#86868B",
          fontSize: 32,
          fontWeight: 400,
          letterSpacing: "-0.02em",
          marginTop: 22,
          opacity: interpolate(frame, [8, 26], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [8, 48], [1.08, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        In California.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const AppleTribute = () => {
  const { durationInFrames } = useVideoConfig();

  return (
    <>
      <Audio
        name="AppleTribute background beat"
        src={staticFile("audio/beat.mp3")}
        volume={(f) =>
          interpolate(
            f,
            [0, 15, durationInFrames - 30, durationInFrames - 1],
            [0, 0.85, 0.85, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.42, 0, 0.58, 1),
            },
          )
        }
      />
      <TransitionSeries>
        <TransitionSeries.Sequence
          name="01 - Think. Design. Create. Innovate."
          durationInFrames={102}
        >
          <KineticTypographyScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 12 })}
        />
        <TransitionSeries.Sequence
          name="02 - Power meets simplicity."
          durationInFrames={132}
        >
          <PowerSimplicityScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 12 })}
        />
        <TransitionSeries.Sequence
          name="03 - Bento Grid"
          durationInFrames={162}
        >
          <BentoGridScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade({ shouldFadeOutExitingScene: true })}
          timing={linearTiming({ durationInFrames: 12 })}
        />
        <TransitionSeries.Sequence
          name="04 - Designed by Apple."
          durationInFrames={90}
        >
          <DesignedInCaliforniaScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </>
  );
};
