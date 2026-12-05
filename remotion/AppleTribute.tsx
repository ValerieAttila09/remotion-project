import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/Inter";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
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
          scale:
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
            }) *
            interpolate(frame, [0, 21], [0.98, 1.025], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          translate: interpolate(
            frame,
            [0, 21],
            ["0px 8px", "0px -2px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          ),
        }}
      >
        {word}
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const StackedInnovate = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        backgroundColor: "#F5F5F7",
        color: "#1D1D1F",
        display: "flex",
        flexDirection: "column",
        fontFamily: inter.fontFamily,
        justifyContent: "center",
      }}
    >
      <div
        style={{
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          lineHeight: 0.84,
          scale: interpolate(frame, [0, 23], [1, 1.025], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0, 23], ["0px 4px", "0px -4px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            fontSize: 108,
            fontWeight: 700,
            letterSpacing: "-0.07em",
            opacity: interpolate(frame, [0, 8], [0, 0.25], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [0, 8], ["0px -72px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Innovate.
        </div>
        <Interactive.Div
          name="Innovate stacked center"
          style={{
            fontSize: 144,
            fontWeight: 800,
            letterSpacing: "-0.075em",
            opacity: interpolate(frame, [0, 3], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: spring({
              frame,
              fps,
              config: {
                damping: 16,
                mass: 0.5,
                overshootClamping: true,
                stiffness: 360,
              },
              durationInFrames: 10,
            }),
          }}
        >
          Innovate.
        </Interactive.Div>
        <div
          style={{
            fontSize: 108,
            fontWeight: 700,
            letterSpacing: "-0.07em",
            opacity: interpolate(frame, [0, 8], [0, 0.25], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [0, 8], ["0px 72px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Innovate.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const KineticTypographyScene = () => (
  <Series>
    <Series.Sequence name="Think" durationInFrames={22}>
      <SnapWord
        word="Think."
        name="Think word"
        backgroundColor="#000000"
        color="#FFFFFF"
      />
    </Series.Sequence>
    <Series.Sequence name="Design" durationInFrames={22}>
      <SnapWord
        word="Design."
        name="Design word"
        backgroundColor="#F5F5F7"
        color="#1D1D1F"
      />
    </Series.Sequence>
    <Series.Sequence name="Create" durationInFrames={22}>
      <SnapWord
        word="Create."
        name="Create word"
        backgroundColor="#000000"
        color="#FFFFFF"
      />
    </Series.Sequence>
    <Series.Sequence name="Innovate stacked repetition" durationInFrames={24}>
      <StackedInnovate />
    </Series.Sequence>
  </Series>
);

const PowerSimplicityScene = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        backgroundColor: "#000000",
        display: "flex",
        fontFamily: inter.fontFamily,
        justifyContent: "center",
      }}
    >
      <Interactive.Div
        name="Wiped Power meets simplicity text"
        style={{
          alignItems: "center",
          clipPath: `inset(0 ${interpolate(frame, [0, 38], [100, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })}% 0 0)`,
          display: "flex",
          fontSize: 76,
          fontWeight: 600,
          gap: 18,
          justifyContent: "center",
          letterSpacing: "-0.045em",
          scale: interpolate(frame, [0, 131], [1, 1.06], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
          whiteSpace: "nowrap",
          width: 1200,
          WebkitTextStroke: "2px #FFFFFF",
        }}
      >
        <span style={{ color: "transparent" }}>Power</span>
        <span style={{ color: "#FFFFFF", WebkitTextStroke: "0px" }}>
          meets
        </span>
        <span
          style={{
            backgroundImage:
              "linear-gradient(110deg, #F5F5F7 12%, #B8C6D9 52%, #70A9E8 100%)",
            backgroundClip: "text",
            color: "transparent",
            WebkitBackgroundClip: "text",
            WebkitTextStroke: "0px",
          }}
        >
          simplicity.
        </span>
      </Interactive.Div>
      <div
        aria-hidden="true"
        style={{
          backgroundColor: "#FFFFFF",
          boxShadow: "0 0 18px rgba(255,255,255,0.65)",
          height: "100%",
          left: interpolate(frame, [0, 44], [-2, 1280], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          opacity: interpolate(frame, [0, 2, 38, 46], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          position: "absolute",
          top: 0,
          width: 4,
        }}
      />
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
          scale: interpolate(frame, [0, 149], [1, 1.04], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(
            frame,
            [0, 149],
            ["0px 6px", "-8px -6px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          ),
          width: 1080,
        }}
      >
        <Interactive.Div
          name="Apple Silicon card"
          style={{
            alignItems: "flex-start",
            backdropFilter: "blur(18px)",
            backgroundClip: "padding-box, border-box",
            backgroundImage:
              "linear-gradient(rgba(16,16,18,0.98), rgba(16,16,18,0.98)), linear-gradient(110deg, rgba(255,255,255,0.12) 30%, rgba(120,174,255,0.72) 50%, rgba(255,255,255,0.12) 70%)",
            backgroundOrigin: "border-box",
            backgroundPosition: `0% 0%, ${interpolate(
              frame,
              [0, 149],
              [-100, 100],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            )}% 0%`,
            backgroundSize: "100% 100%, 300% 100%",
            border: "1px solid transparent",
            borderRadius: 28,
            display: "flex",
            flexDirection: "column",
            gridColumn: "1",
            gridRow: "1",
            justifyContent: "center",
            opacity: interpolate(frame, [5, 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            padding: 36,
            scale: interpolate(
              spring({
                frame: frame - 5,
                fps,
                config: {
                  damping: 18,
                  mass: 0.7,
                  overshootClamping: true,
                  stiffness: 260,
                },
                durationInFrames: 26,
              }),
              [0, 1],
              [0.82, 1],
            ),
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
          name="Built-in Privacy card"
          style={{
            alignItems: "flex-start",
            backdropFilter: "blur(18px)",
            backgroundClip: "padding-box, border-box",
            backgroundImage:
              "linear-gradient(rgba(16,16,18,0.98), rgba(16,16,18,0.98)), linear-gradient(110deg, rgba(255,255,255,0.12) 30%, rgba(120,174,255,0.72) 50%, rgba(255,255,255,0.12) 70%)",
            backgroundOrigin: "border-box",
            backgroundPosition: `0% 0%, ${interpolate(
              frame,
              [0, 149],
              [-100, 100],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            )}% 0%`,
            backgroundSize: "100% 100%, 300% 100%",
            border: "1px solid transparent",
            borderRadius: 28,
            display: "flex",
            flexDirection: "column",
            gridColumn: "1",
            gridRow: "2",
            justifyContent: "center",
            opacity: interpolate(frame, [22, 37], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            padding: 36,
            scale: interpolate(
              spring({
                frame: frame - 22,
                fps,
                config: {
                  damping: 18,
                  mass: 0.7,
                  overshootClamping: true,
                  stiffness: 260,
                },
                durationInFrames: 26,
              }),
              [0, 1],
              [0.82, 1],
            ),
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
        <Interactive.Div
          name="Seamless Ecosystem card"
          style={{
            alignItems: "flex-start",
            backdropFilter: "blur(18px)",
            backgroundClip: "padding-box, border-box",
            backgroundImage:
              "linear-gradient(rgba(16,16,18,0.98), rgba(16,16,18,0.98)), linear-gradient(110deg, rgba(255,255,255,0.12) 30%, rgba(120,174,255,0.72) 50%, rgba(255,255,255,0.12) 70%)",
            backgroundOrigin: "border-box",
            backgroundPosition: `0% 0%, ${interpolate(
              frame,
              [0, 149],
              [-100, 100],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            )}% 0%`,
            backgroundSize: "100% 100%, 300% 100%",
            border: "1px solid transparent",
            borderRadius: 28,
            display: "flex",
            flexDirection: "column",
            gridColumn: "2",
            gridRow: "1 / 3",
            justifyContent: "center",
            opacity: interpolate(frame, [39, 54], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            padding: 36,
            scale: interpolate(
              spring({
                frame: frame - 39,
                fps,
                config: {
                  damping: 18,
                  mass: 0.7,
                  overshootClamping: true,
                  stiffness: 260,
                },
                durationInFrames: 26,
              }),
              [0, 1],
              [0.82, 1],
            ),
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
        backgroundColor: "#F5F5F7",
        color: "#1D1D1F",
        display: "flex",
        flexDirection: "column",
        fontFamily: inter.fontFamily,
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <div
        style={{
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [0, 89], [1.12, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        <Interactive.Div
          name="Designed by Apple title"
          style={{
            fontSize: 84,
            fontWeight: 600,
            letterSpacing: "-0.055em",
            lineHeight: 1.05,
          }}
        >
          Designed by Apple.
        </Interactive.Div>
        <Interactive.Div
          name="In California subtitle"
          style={{
            color: "#6E6E73",
            fontSize: 32,
            fontWeight: 400,
            letterSpacing: "-0.02em",
            marginTop: 22,
          }}
        >
          In California<span style={{ color: "#0071E3" }}>.</span>
        </Interactive.Div>
      </div>
      <AbsoluteFill
        style={{
          backgroundColor: "#000000",
          opacity: interpolate(frame, [74, 89], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.42, 0, 0.58, 1),
          }),
        }}
      />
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
        durationInFrames={durationInFrames}
        loop
        volume={(frame) =>
          interpolate(
            frame,
            [0, 15, durationInFrames - 15, durationInFrames - 1],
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
          name="01 - Rapid Kinetic Typography"
          durationInFrames={90}
        >
          <KineticTypographyScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence
          name="02 - Vertical Line Wipe"
          durationInFrames={132}
        >
          <PowerSimplicityScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 12 })}
        />
        <TransitionSeries.Sequence
          name="03 - Dynamic Bento Grid"
          durationInFrames={162}
        >
          <BentoGridScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 12 })}
        />
        <TransitionSeries.Sequence
          name="04 - Designed by Apple"
          durationInFrames={90}
        >
          <DesignedInCaliforniaScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </>
  );
};
