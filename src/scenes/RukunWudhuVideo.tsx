import React from "react";
import { loadFont as loadAmiri } from "@remotion/google-fonts/Amiri";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { WarmCreamPaperBackground } from "../components/bilal/WarmCreamPaperBackground";
import { WatermarkOverlay } from "../components/WatermarkOverlay";
import {
  ComparisonBadge,
  ENDING_SCENE,
  GuideLayerConfig,
  INTRO_SCENE,
  RUKUN_PILLARS,
  RUKUN_WUDHU_AUDIO_FILE,
  RUKUN_WUDHU_COLORS,
  RUKUN_WUDHU_FPS,
  RUKUN_WUDHU_HEADER,
  RUKUN_WUDHU_SOURCE,
  RUKUN_WUDHU_TOTAL_FRAMES,
  RukunPillarScene,
  SubtitleCue,
  VerticalListConfig,
} from "../data/rukun-wudhu-timeline";

export { RUKUN_WUDHU_FPS, RUKUN_WUDHU_TOTAL_FRAMES };

const { fontFamily: AMIRI_FONT } = loadAmiri("normal", {
  weights: ["400", "700"],
  subsets: ["arabic", "latin"],
});

const { fontFamily: SANS_FONT } = loadPlusJakartaSans("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const CALM_SPRING = {
  damping: 28,
  stiffness: 78,
  mass: 1,
} as const;

const FADE_SEC = 0.45;

/**
 * Ornamen garis geometris Islami tipis (bintang 8 sudut / rub al-hizb minimal)
 * yang muncul perlahan pada Scene 0 (Intro).
 */
const GeometricDivider: React.FC<{ progress: number; width?: number }> = ({
  progress,
  width = 360,
}) => {
  const lineScale = interpolate(progress, [0, 1], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const half = width / 2;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: progress,
        transform: `scaleX(${lineScale})`,
      }}
    >
      <svg
        width={width}
        height={32}
        viewBox={`0 0 ${width} 32`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line
          x1={0}
          y1={16}
          x2={half - 26}
          y2={16}
          stroke={RUKUN_WUDHU_COLORS.gold}
          strokeWidth={1.6}
          strokeOpacity={0.75}
        />
        <line
          x1={half + 26}
          y1={16}
          x2={width}
          y2={16}
          stroke={RUKUN_WUDHU_COLORS.gold}
          strokeWidth={1.6}
          strokeOpacity={0.75}
        />
        {/* Octagram / rub al-hizb minimal */}
        <rect
          x={half - 9}
          y={7}
          width={18}
          height={18}
          stroke={RUKUN_WUDHU_COLORS.gold}
          strokeWidth={1.6}
          fill="none"
        />
        <rect
          x={half - 9}
          y={7}
          width={18}
          height={18}
          stroke={RUKUN_WUDHU_COLORS.ink}
          strokeWidth={1.2}
          strokeOpacity={0.55}
          fill="none"
          transform={`rotate(45 ${half} 16)`}
        />
        <circle cx={half} cy={16} r={2.2} fill={RUKUN_WUDHU_COLORS.gold} />
      </svg>
    </div>
  );
};

/**
 * Header atas konsisten di seluruh scene edukasi.
 */
const EditorialHeader: React.FC<{ activeIndex?: number }> = ({
  activeIndex,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 108,
        left: 80,
        right: 80,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
      }}
    >
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: activeIndex !== undefined ? "space-between" : "center",
        }}
      >
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.24em",
            color: RUKUN_WUDHU_COLORS.ink,
            textTransform: "uppercase",
          }}
        >
          {RUKUN_WUDHU_HEADER}
        </div>

        {activeIndex !== undefined && (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {RUKUN_PILLARS.map((p, idx) => {
              const isCurrent = idx === activeIndex;
              const isDone = idx < activeIndex;
              return (
                <div
                  key={p.id}
                  style={{
                    width: isCurrent ? 26 : 8,
                    height: 6,
                    borderRadius: 99,
                    backgroundColor: isCurrent
                      ? RUKUN_WUDHU_COLORS.gold
                      : isDone
                        ? RUKUN_WUDHU_COLORS.ink
                        : "rgba(30, 42, 36, 0.2)",
                  }}
                />
              );
            })}
          </div>
        )}
      </div>
      <div
        style={{
          width: "100%",
          height: 1.5,
          backgroundColor: RUKUN_WUDHU_COLORS.rule,
        }}
      />
    </div>
  );
};

/**
 * Subtitle progresif per kata (word-by-word) mengikuti ketukan suara narator.
 * Setiap kata muncul perlahan sesuai bobot panjang kata di dalam jendela waktu cue.
 */
const ProgressiveSubtitle: React.FC<{
  cues: SubtitleCue[];
  currentTimeSec: number;
}> = ({ cues, currentTimeSec }) => {
  const activeCue = cues.find(
    (c) => currentTimeSec >= c.start && currentTimeSec < c.end
  );
  if (!activeCue) return null;

  // Pecah semua segmen menjadi token kata individual sambil mempertahankan flag highlight
  const words: { word: string; highlight: boolean; weight: number }[] = [];
  for (const seg of activeCue.segments) {
    const parts = seg.text.split(/(\s+)/);
    for (const part of parts) {
      if (part.trim().length === 0) continue;
      words.push({
        word: part,
        highlight: Boolean(seg.highlight),
        // Bobot panjang kata agar kata panjang mendapat durasi tampil sedikit lebih proporsional
        weight: Math.max(2, part.length),
      });
    }
  }

  const totalWeight = words.reduce((acc, w) => acc + w.weight, 0);
  const speakStart = activeCue.start;
  const speakEnd = activeCue.speakEnd ?? activeCue.end - 0.15;
  const speakDur = Math.max(0.25, speakEnd - speakStart);

  const fadeOut = interpolate(
    currentTimeSec,
    [activeCue.end - 0.18, activeCue.end],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );

  let cumulative = 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 84,
        right: 84,
        bottom: 196,
        minHeight: 164,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        opacity: fadeOut,
      }}
    >
      <p
        style={{
          margin: 0,
          fontFamily: SANS_FONT,
          fontSize: 38,
          fontWeight: 500,
          lineHeight: 1.5,
          color: RUKUN_WUDHU_COLORS.ink,
          letterSpacing: "-0.01em",
          maxWidth: 880,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          columnGap: 11,
          rowGap: 4,
        }}
      >
        {words.map((token, idx) => {
          const wStart = speakStart + (cumulative / totalWeight) * speakDur;
          cumulative += token.weight;

          const wordProg = interpolate(
            currentTimeSec,
            [wStart, wStart + 0.16],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            }
          );
          const wordY = interpolate(wordProg, [0, 1], [6, 0]);

          return (
            <span
              key={`${idx}-${token.word}`}
              style={{
                display: "inline-block",
                opacity: wordProg,
                transform: `translateY(${wordY}px)`,
                color: token.highlight
                  ? RUKUN_WUDHU_COLORS.gold
                  : RUKUN_WUDHU_COLORS.ink,
                fontWeight: token.highlight ? 700 : 500,
                fontSize: token.highlight ? 41 : 38,
              }}
            >
              {token.word}
            </span>
          );
        })}
      </p>
    </div>
  );
};

/**
 * Scene 0 — Intro Judul. Langsung terlihat sejak frame 0 tanpa jeda kosong.
 */
const IntroSceneView: React.FC<{ currentTimeSec: number }> = ({
  currentTimeSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (currentTimeSec > INTRO_SCENE.end + FADE_SEC) return null;

  const exitOpacity = interpolate(
    currentTimeSec,
    [INTRO_SCENE.end - FADE_SEC, INTRO_SCENE.end + 0.1],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.ease),
    }
  );

  // Muncul tenang mulai dari frame 0 agar frame pertama tidak pernah kosong
  const ornamentProg = spring({
    frame,
    fps,
    config: CALM_SPRING,
    durationInFrames: 36,
  });

  const titleScale = interpolate(ornamentProg, [0, 1], [0.97, 1]);

  return (
    <AbsoluteFill style={{ opacity: exitOpacity }}>
      <EditorialHeader />

      {/* Area Utama Tengah */}
      <div
        style={{
          position: "absolute",
          top: 260,
          bottom: 390,
          left: 84,
          right: 84,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 36,
        }}
      >
        {/* Bingkai tipis editorial */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            padding: "56px 40px",
            borderTop: `1.5px solid ${RUKUN_WUDHU_COLORS.ruleGold}`,
            borderBottom: `1.5px solid ${RUKUN_WUDHU_COLORS.ruleGold}`,
            width: "100%",
            maxWidth: 820,
            transform: `scale(${titleScale})`,
          }}
        >
          <div
            style={{
              fontFamily: AMIRI_FONT,
              fontSize: 58,
              lineHeight: 1.5,
              color: RUKUN_WUDHU_COLORS.gold,
              direction: "rtl",
            }}
          >
            فُرُوضُ الْوُضُوءِ
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: SANS_FONT,
              fontSize: 94,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: RUKUN_WUDHU_COLORS.ink,
            }}
          >
            {INTRO_SCENE.title}
          </h1>

          <GeometricDivider progress={ornamentProg} width={380} />

          <p
            style={{
              margin: 0,
              fontFamily: SANS_FONT,
              fontSize: 32,
              fontWeight: 500,
              lineHeight: 1.45,
              color: RUKUN_WUDHU_COLORS.inkMuted,
              fontStyle: "italic",
              maxWidth: 680,
            }}
          >
            {INTRO_SCENE.subtitle}
          </p>
        </div>

        {/* Penanda jumlah perkara */}
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.22em",
            color: RUKUN_WUDHU_COLORS.inkSoft,
            textTransform: "uppercase",
          }}
        >
          01 — 06
        </div>
      </div>

      <ProgressiveSubtitle
        cues={INTRO_SCENE.cues}
        currentTimeSec={currentTimeSec}
      />
    </AbsoluteFill>
  );
};

/**
 * Menampilkan satu layer garis batas (guide line) aksen perunggu tua yang hanya
 * muncul/tergambar tepat saat narator menyebutkannya — tidak pernah mendahului suara.
 */
const VoiceSyncedGuideLayer: React.FC<{
  layer: GuideLayerConfig;
  currentTimeSec: number;
  sceneOpacity: number;
  imgScale: number;
}> = ({ layer, currentTimeSec, sceneOpacity, imgScale }) => {
  if (currentTimeSec < layer.start) return null;

  const progress = interpolate(
    currentTimeSec,
    [layer.start, layer.end],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  let clipPath: string | undefined;
  let layerOpacity = sceneOpacity;

  if (layer.direction === "top-to-bottom") {
    const bottomInset = (1 - progress) * 100;
    clipPath = `inset(0% 0% ${bottomInset}% 0%)`;
  } else if (layer.direction === "left-to-right") {
    const rightInset = (1 - progress) * 100;
    clipPath = `inset(0% ${rightInset}% 0% 0%)`;
  } else if (layer.direction === "right-to-left") {
    const leftInset = (1 - progress) * 100;
    clipPath = `inset(0% 0% 0% ${leftInset}%)`;
  } else if (layer.direction === "center-horizontal") {
    const sideInset = (1 - progress) * 50;
    clipPath = `inset(0% ${sideInset}% 0% ${sideInset}%)`;
  } else {
    layerOpacity = sceneOpacity * progress;
  }

  return (
    <Img
      src={staticFile(layer.image)}
      style={{
        position: "absolute",
        top: 660,
        left: 160,
        width: 760,
        height: 760,
        objectFit: "contain",
        mixBlendMode: "multiply",
        opacity: layerOpacity,
        transform: `scale(${imgScale})`,
        clipPath,
        pointerEvents: "none",
      }}
    />
  );
};

/**
 * Badge penanda centang (sah) / silang (tidak sah) bergaya editorial minimalis.
 */
const CheckCrossBadge: React.FC<{
  badge: ComparisonBadge;
  currentTimeSec: number;
  sceneOpacity: number;
}> = ({ badge, currentTimeSec, sceneOpacity }) => {
  const { fps } = useVideoConfig();
  if (currentTimeSec < badge.appearAt - 0.05) return null;
  if (badge.hideAt !== undefined && currentTimeSec > badge.hideAt + 0.35) {
    return null;
  }

  const localFrame = Math.max(
    0,
    Math.round((currentTimeSec - badge.appearAt) * fps)
  );
  const enter = spring({
    frame: localFrame,
    fps,
    config: CALM_SPRING,
    durationInFrames: 20,
  });

  const hideFade =
    badge.hideAt !== undefined
      ? interpolate(currentTimeSec, [badge.hideAt - 0.25, badge.hideAt + 0.1], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.ease),
        })
      : 1;

  const isValid = badge.type === "check";
  const color = isValid ? RUKUN_WUDHU_COLORS.valid : RUKUN_WUDHU_COLORS.invalid;
  const bg = isValid ? RUKUN_WUDHU_COLORS.validBg : RUKUN_WUDHU_COLORS.invalidBg;
  const border = isValid
    ? RUKUN_WUDHU_COLORS.validBorder
    : RUKUN_WUDHU_COLORS.invalidBorder;

  const opacity = enter * hideFade * sceneOpacity;
  const translateY = interpolate(enter, [0, 1], [10, 0]);
  const scale = interpolate(enter, [0, 1], [0.94, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: `${badge.leftPct ?? 50}%`,
        top: badge.topPx,
        transform: `translate(-50%, ${translateY}px) scale(${scale})`,
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 8,
        minWidth: 260,
        pointerEvents: "none",
      }}
    >
      {/* Ikon lingkaran centang / silang */}
      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: 999,
          backgroundColor: bg,
          border: `2px solid ${border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          width={28}
          height={28}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {isValid ? (
            <path
              d="M5 12.5L9.5 17L19 7.5"
              stroke={color}
              strokeWidth={2.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <>
              <path
                d="M7 7L17 17"
                stroke={color}
                strokeWidth={2.8}
                strokeLinecap="round"
              />
              <path
                d="M17 7L7 17"
                stroke={color}
                strokeWidth={2.8}
                strokeLinecap="round"
              />
            </>
          )}
        </svg>
      </div>

      <div
        style={{
          fontFamily: SANS_FONT,
          fontSize: 27,
          fontWeight: 700,
          color,
          letterSpacing: "-0.01em",
          lineHeight: 1.2,
        }}
      >
        {badge.label}
      </div>

      {badge.sublabel && (
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: 21,
            fontWeight: 500,
            color: RUKUN_WUDHU_COLORS.inkMuted,
            lineHeight: 1.25,
          }}
        >
          {badge.sublabel}
        </div>
      )}
    </div>
  );
};

/**
 * Daftar vertikal bersih (misal 3 contoh niat wudhu) sehingga tidak perlu
 * diduplikasi di area subtitle bawah.
 */
const VerticalListView: React.FC<{
  list: VerticalListConfig;
  currentTimeSec: number;
  sceneOpacity: number;
}> = ({ list, currentTimeSec, sceneOpacity }) => {
  const { fps } = useVideoConfig();
  if (currentTimeSec < list.start - 0.1) return null;

  const listEnter = interpolate(
    currentTimeSec,
    [list.start - 0.1, list.start + 0.35],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 720,
        left: 112,
        right: 112,
        display: "flex",
        flexDirection: "column",
        gap: 32,
        opacity: listEnter * sceneOpacity,
      }}
    >
      {/* Judul daftar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 18,
          marginBottom: 8,
        }}
      >
        <span
          style={{
            width: 44,
            height: 1.5,
            backgroundColor: RUKUN_WUDHU_COLORS.ruleGold,
          }}
        />
        <span
          style={{
            fontFamily: SANS_FONT,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: RUKUN_WUDHU_COLORS.gold,
            textTransform: "uppercase",
          }}
        >
          {list.title}
        </span>
        <span
          style={{
            width: 44,
            height: 1.5,
            backgroundColor: RUKUN_WUDHU_COLORS.ruleGold,
          }}
        />
      </div>

      {/* Item list ke bawah */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        {list.items.map((item) => {
          const itemFrame = Math.max(
            0,
            Math.round((currentTimeSec - item.appearAt) * fps)
          );
          const show = currentTimeSec >= item.appearAt - 0.05;
          const prog = show
            ? spring({
                frame: itemFrame,
                fps,
                config: CALM_SPRING,
                durationInFrames: 22,
              })
            : 0;
          const y = interpolate(prog, [0, 1], [14, 0]);

          return (
            <div
              key={item.number}
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 28,
                paddingBottom: 26,
                borderBottom: `1.5px solid ${RUKUN_WUDHU_COLORS.rule}`,
                opacity: prog,
                transform: `translateY(${y}px)`,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  minWidth: 68,
                  borderRadius: 999,
                  border: `1.8px solid ${RUKUN_WUDHU_COLORS.gold}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: SANS_FONT,
                  fontSize: 28,
                  fontWeight: 800,
                  color: RUKUN_WUDHU_COLORS.gold,
                }}
              >
                {item.number}
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <div
                  style={{
                    fontFamily: SANS_FONT,
                    fontSize: 40,
                    fontWeight: 700,
                    color: RUKUN_WUDHU_COLORS.ink,
                    lineHeight: 1.2,
                  }}
                >
                  {item.text}
                </div>
                {item.subtext && (
                  <div
                    style={{
                      fontFamily: SANS_FONT,
                      fontSize: 25,
                      fontWeight: 500,
                      color: RUKUN_WUDHU_COLORS.inkSoft,
                      fontStyle: "italic",
                    }}
                  >
                    {item.subtext}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TERTIB_STEPS = [
  { num: "01", label: "Niat", image: "images/rukun-1.png", row: 0, col: 0 },
  { num: "02", label: "Wajah", image: "images/rukun-2.png", row: 0, col: 1 },
  { num: "03", label: "Tangan", image: "images/rukun-3.png", row: 0, col: 2 },
  { num: "04", label: "Kepala", image: "images/rukun-4.png", row: 1, col: 0 },
  { num: "05", label: "Kaki", image: "images/rukun-5.png", row: 1, col: 1 },
] as const;

/**
 * Diagram urutan Tertib (Scene 6) menggunakan ilustrasi ASLI dari Rukun 1–5
 * (Niat -> Wajah -> Tangan -> Kepala -> Kaki) tanpa isolating stacking context
 * sehingga mixBlendMode: 'multiply' menyatu sempurna dengan kertas krem.
 */
const TertibSequenceDiagram: React.FC<{
  startSec: number;
  endSec: number;
  currentTimeSec: number;
  sceneOpacity: number;
}> = ({ startSec, endSec, currentTimeSec, sceneOpacity }) => {
  const { fps } = useVideoConfig();
  if (currentTimeSec < startSec - 0.1) return null;

  const span = Math.max(0.5, endSec - startSec);
  const stepGap = span / TERTIB_STEPS.length;

  const iconSize = 186;
  const row1Top = 640;
  const row2Top = 965;

  // Koordinat pusat horizontal masing-masing kartu (canvas 1080px)
  const row1Centers = [215, 540, 865];
  const row2Centers = [378, 702];

  const getStepProg = (i: number) => {
    const t0 = startSec + i * stepGap * 0.85;
    if (currentTimeSec < t0 - 0.05) return 0;
    const localF = Math.max(0, Math.round((currentTimeSec - t0) * fps));
    return spring({
      frame: localF,
      fps,
      config: CALM_SPRING,
      durationInFrames: 20,
    });
  };

  const renderArrow = (
    x: number,
    y: number,
    prog: number,
    direction: "right" | "down" = "right"
  ) => (
    <svg
      key={`arrow-${x}-${y}`}
      width={40}
      height={40}
      viewBox="0 0 24 24"
      fill="none"
      style={{
        position: "absolute",
        left: x - 20,
        top: y - 20,
        opacity: prog * sceneOpacity,
        pointerEvents: "none",
      }}
    >
      {direction === "right" ? (
        <path
          d="M4 12H19M19 12L13.5 6.5M19 12L13.5 17.5"
          stroke={RUKUN_WUDHU_COLORS.gold}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M12 4V19M12 19L6.5 13.5M12 19L17.5 13.5"
          stroke={RUKUN_WUDHU_COLORS.gold}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );

  return (
    <>
      {TERTIB_STEPS.map((step, i) => {
        const cx =
          step.row === 0 ? row1Centers[step.col] : row2Centers[step.col];
        const top = step.row === 0 ? row1Top : row2Top;
        const prog = getStepProg(i);
        const opacity = prog * sceneOpacity;
        const scale = interpolate(prog, [0, 1], [0.92, 1]);

        return (
          <React.Fragment key={step.num}>
            {/* Ilustrasi asli (tanpa wrapper ber-opacity/transform agar multiply tembus ke kertas) */}
            <Img
              src={staticFile(step.image)}
              style={{
                position: "absolute",
                left: cx - iconSize / 2,
                top,
                width: iconSize,
                height: iconSize,
                objectFit: "contain",
                mixBlendMode: "multiply",
                opacity,
                transform: `scale(${scale})`,
                pointerEvents: "none",
              }}
            />

            {/* Label nomor & nama rukun di bawah ilustrasi */}
            <div
              style={{
                position: "absolute",
                left: cx - 105,
                top: top + iconSize + 6,
                width: 210,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                opacity,
                pointerEvents: "none",
              }}
            >
              <span
                style={{
                  fontFamily: SANS_FONT,
                  fontSize: 21,
                  fontWeight: 800,
                  color: RUKUN_WUDHU_COLORS.gold,
                  letterSpacing: "0.06em",
                }}
              >
                {step.num}
              </span>
              <span
                style={{
                  fontFamily: SANS_FONT,
                  fontSize: 24,
                  fontWeight: 700,
                  color: RUKUN_WUDHU_COLORS.ink,
                }}
              >
                {step.label}
              </span>
            </div>
          </React.Fragment>
        );
      })}

      {/* Panah penghubung antar rukun: 01 -> 02, 02 -> 03, 04 -> 05 */}
      {renderArrow((row1Centers[0] + row1Centers[1]) / 2, row1Top + iconSize / 2, getStepProg(1))}
      {renderArrow((row1Centers[1] + row1Centers[2]) / 2, row1Top + iconSize / 2, getStepProg(2))}
      {renderArrow((row2Centers[0] + row2Centers[1]) / 2, row2Top + iconSize / 2, getStepProg(4))}

      {/* Panah transisi kecil dari baris 1 ke baris 2 */}
      <svg
        width={120}
        height={40}
        viewBox="0 0 120 40"
        fill="none"
        style={{
          position: "absolute",
          left: 540 - 60,
          top: 896,
          opacity: getStepProg(3) * sceneOpacity,
          pointerEvents: "none",
        }}
      >
        <path
          d="M12 12H108M60 12V30M60 30L52 22M60 30L68 22"
          stroke={RUKUN_WUDHU_COLORS.gold}
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity={0.75}
        />
      </svg>
    </>
  );
};

/**
 * Scene 1–6 — Satu tampilan rukun wudhu minimalis editorial.
 * Seluruh elemen teks (Arab, Latin, subtitle) dan garis batas ilustrasi
 * muncul sinkron mengikuti suara narator.
 */
const PillarSceneView: React.FC<{
  scene: RukunPillarScene;
  index: number;
  currentTimeSec: number;
}> = ({ scene, index, currentTimeSec }) => {
  const { fps } = useVideoConfig();

  const visStart = scene.start - 0.1;
  const visEnd = scene.end + FADE_SEC;
  if (currentTimeSec < visStart || currentTimeSec > visEnd) return null;

  const localFrame = Math.max(
    0,
    Math.round((currentTimeSec - scene.start) * fps)
  );

  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: CALM_SPRING,
    durationInFrames: 24,
  });

  const fadeOut = interpolate(
    currentTimeSec,
    [scene.end - FADE_SEC, scene.end + 0.05],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.ease),
    }
  );

  const sceneOpacity = Math.min(enterSpring, fadeOut);
  const textY = interpolate(enterSpring, [0, 1], [12, 0]);
  const imgScale = interpolate(enterSpring, [0, 1], [0.96, 1.0]);

  // Lafaz Arab muncul tepat saat narator membacanya
  const arabicOpacity =
    Math.min(
      interpolate(
        currentTimeSec,
        [scene.arabicAppearAt, scene.arabicAppearAt + 0.35],
        [0, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        }
      ),
      fadeOut
    );
  const arabicY = interpolate(arabicOpacity, [0, 1], [10, 0]);

  // Terjemahan singkat muncul tepat saat narator menyebut "Artinya ..."
  const latinOpacity = Math.min(
    interpolate(
      currentTimeSec,
      [scene.latinAppearAt, scene.latinAppearAt + 0.35],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      }
    ),
    fadeOut
  );
  const latinY = interpolate(latinOpacity, [0, 1], [8, 0]);

  // Crossfade ke ilustrasi detail tambahan (janggut, kuku, rambut, khuf)
  let detailOpacity = 0;
  let primaryFadeOut = 1;
  let detailScale = 1;
  if (scene.detailIllustration) {
    const dStart = scene.detailIllustration.start;
    const crossDur = 0.45;
    if (currentTimeSec >= dStart - 0.1) {
      const p = interpolate(currentTimeSec, [dStart - 0.1, dStart + crossDur], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.ease),
      });
      primaryFadeOut = 1 - p;
      detailOpacity = p * fadeOut;
      detailScale = interpolate(p, [0, 1], [0.96, 1.0]);
    }
  }

  // Jika ada daftar vertikal (misal 3 contoh niat), fade out ilustrasi utama saat list masuk
  if (scene.verticalList && currentTimeSec >= scene.verticalList.start - 0.15) {
    const lp = interpolate(
      currentTimeSec,
      [scene.verticalList.start - 0.15, scene.verticalList.start + 0.25],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.ease),
      }
    );
    primaryFadeOut = Math.min(primaryFadeOut, 1 - lp);
  }

  const hasActiveCue = scene.cues.some(
    (c) => currentTimeSec >= c.start && currentTimeSec < c.end
  );

  // Untuk Scene 6 (Tertib), seluruh gambar urutan diungkap bertahap kiri->kanan
  let baseClipPath: string | undefined;
  let baseOpacity = sceneOpacity * primaryFadeOut;
  if (scene.revealBaseWindow) {
    if (currentTimeSec < scene.revealBaseWindow.start) {
      baseOpacity = 0;
    } else {
      const seqProg = interpolate(
        currentTimeSec,
        [scene.revealBaseWindow.start, scene.revealBaseWindow.end],
        [0, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        }
      );
      baseClipPath = `inset(0% ${(1 - seqProg) * 100}% 0% 0%)`;
    }
  }

  return (
    <AbsoluteFill>
      <div style={{ opacity: sceneOpacity }}>
        <EditorialHeader activeIndex={index} />
      </div>

      {/* Area Tengah Atas: Nomor Urut + Lafaz Arab Matan at-Taqrib */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 18,
          transform: `translateY(${textY}px)`,
        }}
      >
        {/* Nomor urut */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            opacity: sceneOpacity,
          }}
        >
          <span
            style={{
              width: 34,
              height: 1.5,
              backgroundColor: RUKUN_WUDHU_COLORS.gold,
            }}
          />
          <span
            style={{
              fontFamily: SANS_FONT,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: RUKUN_WUDHU_COLORS.gold,
            }}
          >
            {scene.number}
          </span>
          <span
            style={{
              width: 34,
              height: 1.5,
              backgroundColor: RUKUN_WUDHU_COLORS.gold,
            }}
          />
        </div>

        {/* Teks Arab utama (Amiri, besar, harakat lengkap) — sinkron dengan audio */}
        <div
          style={{
            fontFamily: AMIRI_FONT,
            fontSize: scene.arabic.length > 26 ? 68 : 78,
            fontWeight: 700,
            lineHeight: 1.55,
            color: RUKUN_WUDHU_COLORS.ink,
            direction: "rtl",
            paddingLeft: 12,
            paddingRight: 12,
            opacity: arabicOpacity,
            transform: `translateY(${arabicY}px)`,
          }}
        >
          {scene.arabic}
        </div>

        {/* Transliterasi / judul singkat — sinkron saat "Artinya ..." */}
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: "0.02em",
            color: RUKUN_WUDHU_COLORS.inkMuted,
            opacity: latinOpacity,
            transform: `translateY(${latinY}px)`,
          }}
        >
          {scene.latinTitle}
        </div>
      </div>

      {/* Area Tengah Bawah: Khusus Scene 6 (Tertib), tampilkan urutan ilustrasi ASLI Rukun 1–5 */}
      {scene.id === "rukun-6" ? (
        <TertibSequenceDiagram
          startSec={scene.revealBaseWindow?.start ?? scene.latinAppearAt}
          endSec={scene.revealBaseWindow?.end ?? scene.latinAppearAt + 3.2}
          currentTimeSec={currentTimeSec}
          sceneOpacity={sceneOpacity}
        />
      ) : (
        <Img
          src={staticFile(scene.baseImage)}
          style={{
            position: "absolute",
            top: 660,
            left: 160,
            width: 760,
            height: 760,
            objectFit: "contain",
            mixBlendMode: "multiply",
            opacity: baseOpacity,
            transform: `scale(${imgScale})`,
            clipPath: baseClipPath,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Layer garis batas aksen perunggu tua — muncul sinkron mengikuti suara */}
      {scene.guideLayers.map((layer) => (
        <VoiceSyncedGuideLayer
          key={layer.image}
          layer={layer}
          currentTimeSec={currentTimeSec}
          sceneOpacity={sceneOpacity * primaryFadeOut}
          imgScale={imgScale}
        />
      ))}

      {/* Ilustrasi detail tambahan (janggut, kuku, rambut, khuf) */}
      {scene.detailIllustration && detailOpacity > 0.001 && (
        <Img
          src={staticFile(scene.detailIllustration.image)}
          style={{
            position: "absolute",
            top: 660,
            left: 160,
            width: 760,
            height: 760,
            objectFit: "contain",
            mixBlendMode: "multiply",
            opacity: detailOpacity,
            transform: `scale(${detailScale})`,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Daftar vertikal bersih (misal 3 contoh lafaz niat) */}
      {scene.verticalList && (
        <VerticalListView
          list={scene.verticalList}
          currentTimeSec={currentTimeSec}
          sceneOpacity={sceneOpacity}
        />
      )}

      {/* Penanda centang (sah) / silang (tidak sah) */}
      {scene.badges?.map((badge) => (
        <CheckCrossBadge
          key={`${badge.label}-${badge.appearAt}`}
          badge={badge}
          currentTimeSec={currentTimeSec}
          sceneOpacity={sceneOpacity}
        />
      ))}

      {/* Garis tipis pemisah halus — hanya muncul saat ada subtitle bawah */}
      {hasActiveCue && (
        <div
          style={{
            position: "absolute",
            left: 360,
            right: 360,
            bottom: 392,
            height: 1,
            backgroundColor: RUKUN_WUDHU_COLORS.rule,
            opacity: sceneOpacity,
          }}
        />
      )}

      {/* Area Bawah: Subtitle Progresif per kata (hanya untuk penjelasan tambahan) */}
      <div style={{ opacity: sceneOpacity }}>
        <ProgressiveSubtitle
          cues={scene.cues}
          currentTimeSec={currentTimeSec}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 7 — Ending Card ringkasan 6 rukun wudhu + sumber kitab.
 */
const EndingCardView: React.FC<{ currentTimeSec: number }> = ({
  currentTimeSec,
}) => {
  const { fps } = useVideoConfig();

  if (currentTimeSec < ENDING_SCENE.start - 0.15) return null;

  const localFrame = Math.max(
    0,
    Math.round((currentTimeSec - ENDING_SCENE.start) * fps)
  );
  const fadeIn = spring({
    frame: localFrame,
    fps,
    config: CALM_SPRING,
    durationInFrames: 28,
  });

  return (
    <AbsoluteFill style={{ opacity: fadeIn }}>
      <EditorialHeader />

      <div
        style={{
          position: "absolute",
          top: 230,
          left: 84,
          right: 84,
          bottom: 180,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Judul Ringkasan */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: SANS_FONT,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: RUKUN_WUDHU_COLORS.gold,
              textTransform: "uppercase",
            }}
          >
            Ringkasan
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: SANS_FONT,
              fontSize: 58,
              fontWeight: 800,
              letterSpacing: "-0.025em",
              color: RUKUN_WUDHU_COLORS.ink,
            }}
          >
            6 Rukun Wudhu
          </h2>
          <GeometricDivider progress={fadeIn} width={280} />
        </div>

        {/* Daftar vertikal 6 poin bersih */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            marginTop: 12,
            marginBottom: 12,
          }}
        >
          {RUKUN_PILLARS.map((pillar, i) => {
            const itemProg = spring({
              frame: Math.max(0, localFrame - i * 4),
              fps,
              config: CALM_SPRING,
              durationInFrames: 24,
            });
            const itemY = interpolate(itemProg, [0, 1], [12, 0]);

            return (
              <div
                key={pillar.id}
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 20,
                  paddingBottom: 18,
                  borderBottom: `1px solid ${RUKUN_WUDHU_COLORS.rule}`,
                  opacity: itemProg,
                  transform: `translateY(${itemY}px)`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 22,
                    flex: 1,
                  }}
                >
                  <span
                    style={{
                      fontFamily: SANS_FONT,
                      fontSize: 28,
                      fontWeight: 800,
                      color: RUKUN_WUDHU_COLORS.gold,
                      letterSpacing: "0.08em",
                      minWidth: 46,
                    }}
                  >
                    {pillar.shortNum}
                  </span>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: SANS_FONT,
                        fontSize: 29,
                        fontWeight: 700,
                        color: RUKUN_WUDHU_COLORS.ink,
                        lineHeight: 1.25,
                      }}
                    >
                      {pillar.latinTitle}
                    </span>
                    <span
                      style={{
                        fontFamily: SANS_FONT,
                        fontSize: 21,
                        fontWeight: 500,
                        color: RUKUN_WUDHU_COLORS.inkSoft,
                        fontStyle: "italic",
                      }}
                    >
                      {pillar.summary}
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: AMIRI_FONT,
                    fontSize: 32,
                    fontWeight: 700,
                    color: RUKUN_WUDHU_COLORS.ink,
                    direction: "rtl",
                    textAlign: "right",
                    flexShrink: 0,
                  }}
                >
                  {pillar.arabic}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer sumber */}
        <div
          style={{
            textAlign: "center",
            maxWidth: 820,
            paddingTop: 12,
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: SANS_FONT,
              fontSize: 23,
              fontWeight: 500,
              lineHeight: 1.5,
              color: RUKUN_WUDHU_COLORS.inkMuted,
              fontStyle: "italic",
            }}
          >
            {RUKUN_WUDHU_SOURCE}
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Komposisi utama video edukasi vertikal:
 * "Rukun Wudhu dalam Fathul Qorib" (1080×1920, 30 fps).
 */
export const RukunWudhuVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeSec = frame / fps;

  return (
    <AbsoluteFill>
      {/* Latar belakang tekstur kertas krem kusut 9:16 yang sudah ada */}
      <WarmCreamPaperBackground />

      {/* Audio narasi utama */}
      <Audio src={staticFile(RUKUN_WUDHU_AUDIO_FILE)} />

      {/* Scene 0: Intro Judul */}
      <IntroSceneView currentTimeSec={currentTimeSec} />

      {/* Scene 1–6: Keenam Rukun Wudhu */}
      {RUKUN_PILLARS.map((pillar, idx) => (
        <PillarSceneView
          key={pillar.id}
          scene={pillar}
          index={idx}
          currentTimeSec={currentTimeSec}
        />
      ))}

      {/* Scene 7: Ending Card */}
      <EndingCardView currentTimeSec={currentTimeSec} />

      {/* Watermark kecil otomatis di pojok kanan bawah (opasitas 25%) */}
      <WatermarkOverlay tone="light-bg" />
    </AbsoluteFill>
  );
};
