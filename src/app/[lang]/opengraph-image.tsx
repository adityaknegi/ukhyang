import { ImageResponse } from "next/og";

// One share image for every page. The text is English only: the image
// renderer's built-in font has no Devanagari.
export const alt = "Ukhyang, the flower festival of Kinnaur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const petals = [0, 60, 120, 180, 240, 300];

function Flower({ size: s, color }: { size: number; color: string }) {
  return (
    <svg width={s} height={s} viewBox="0 0 32 32">
      {petals.map((angle) => (
        <ellipse
          key={angle}
          cx="16"
          cy="8"
          rx="4"
          ry="7"
          transform={`rotate(${angle} 16 16)`}
          fill={color}
          opacity="0.85"
        />
      ))}
      <circle cx="16" cy="16" r="3.5" fill="#e0992a" />
    </svg>
  );
}

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          background: "radial-gradient(ellipse 80% 70% at 75% 100%, rgba(224,153,42,0.45), rgba(184,69,107,0.2) 45%, #14241c 75%)",
          backgroundColor: "#14241c",
          color: "#faf6ee",
          padding: "72px 80px",
        }}
      >
        <svg
          width="1200"
          height="260"
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          style={{ position: "absolute", left: 0, bottom: 0 }}
        >
          <path d="M0 300 L200 240 L380 290 L560 220 L700 140 L840 260 L1010 90 L1180 270 L1300 190 L1440 280 V400 H0Z" fill="#31503f" />
          <path d="M1010 90 L950 150 L972 142 L990 160 L1008 142 L1028 162 L1046 148 L1064 152Z" fill="#f3eee2" />
          <path d="M700 140 L658 164 L676 160 L690 174 L704 160 L720 176 L736 170 L742 176Z" fill="#f3eee2" />
          <path d="M0 340 L170 270 L330 330 L520 250 L700 320 L880 260 L1080 330 L1260 270 L1440 320 V400 H0Z" fill="#223b2c" />
          <path d="M0 375 L240 335 L480 368 L760 328 L1040 368 L1280 336 L1440 360 V400 H0Z" fill="#14241c" />
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, letterSpacing: 6, color: "#e0992a" }}>
          <Flower size={40} color="#b8456b" />
          KINNAUR · HIMACHAL PRADESH
        </div>
        <div style={{ marginTop: 36, fontSize: 132, fontWeight: 700, lineHeight: 1 }}>Ukhyang</div>
        <div style={{ marginTop: 20, fontSize: 44, color: "rgba(250,246,238,0.85)" }}>
          The flower festival of Kinnaur
        </div>
        <div style={{ position: "absolute", right: 90, top: 80, display: "flex", gap: 18 }}>
          <Flower size={70} color="#b8456b" />
          <Flower size={44} color="#fffdf8" />
          <Flower size={56} color="#e0992a" />
        </div>
      </div>
    ),
    size,
  );
}
