import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

// Shared 5x7 bitmap glyphs matching components/art/PixelWord.jsx
const GLYPHS = {
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  r: ["00000", "00000", "10110", "11001", "10000", "10000", "10000"],
  o: ["00000", "00000", "01110", "10001", "10001", "10001", "01110"],
  b: ["10000", "10000", "11110", "10001", "10001", "10001", "11110"],
  l: ["01100", "00100", "00100", "00100", "00100", "00100", "01110"],
  e: ["00000", "00000", "01110", "10001", "11111", "10000", "01110"],
  m: ["00000", "00000", "11010", "10101", "10101", "10101", "10001"],
  s: ["00000", "00000", "01111", "10000", "01110", "00001", "11110"],
};

function buildPixelRects(text) {
  const cell = 6;
  const gap = 1;
  const step = cell + gap;
  const letterGap = 6;
  const rects = [];
  let cursorX = 0;

  for (let ci = 0; ci < text.length; ci++) {
    const glyph = GLYPHS[text[ci]];
    if (!glyph) {
      cursorX += 14;
      continue;
    }
    const cols = glyph[0].length;
    for (let r = 0; r < glyph.length; r++) {
      for (let c = 0; c < cols; c++) {
        if (glyph[r][c] === "1") {
          rects.push({ x: cursorX + c * step, y: r * step, size: cell });
        }
      }
    }
    cursorX += cols * step + letterGap;
  }

  return {
    rects,
    width: cursorX - letterGap,
    height: 7 * step - gap,
  };
}

const PIXEL_PROBLEMS = buildPixelRects("Problems");
const BADGES = ["NEXT.JS", "GOLANG", "PYTHON · AI/ML", "FLUTTER"];

export async function renderOgImage() {
  const artPath = path.join(
    process.cwd(),
    "public/assets/img/brand/og-thumbnail.png"
  );
  const artBuffer = await readFile(artPath);
  const artSrc = `data:image/png;base64,${artBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          background: "#011627",
          color: "#c0c7d1",
          display: "flex",
          position: "relative",
          padding: "56px 60px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Crisp outer technical border */}
        <div
          style={{
            position: "absolute",
            top: "24px",
            right: "24px",
            bottom: "24px",
            left: "24px",
            border: "1px solid #5f7d97",
            display: "flex",
          }}
        />

        {/* Corner crosshair ticks */}
        <div style={{ position: "absolute", top: "17px", left: "19px", color: "#5f7d97", fontSize: "18px", display: "flex" }}>+</div>
        <div style={{ position: "absolute", top: "17px", right: "19px", color: "#5f7d97", fontSize: "18px", display: "flex" }}>+</div>
        <div style={{ position: "absolute", bottom: "17px", left: "19px", color: "#5f7d97", fontSize: "18px", display: "flex" }}>+</div>
        <div style={{ position: "absolute", bottom: "17px", right: "19px", color: "#5f7d97", fontSize: "18px", display: "flex" }}>+</div>

        {/* Left column (~56%) */}
        <div
          style={{
            width: "56%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            paddingRight: "40px",
          }}
        >
          {/* Top identity row */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "7px 14px",
                background: "#0a2534",
                border: "1px solid #5f7d97",
                color: "#75d1c4",
                fontSize: "15px",
                fontWeight: 600,
                letterSpacing: "0.08em",
              }}
            >
              <span>PWTEAM.DEV</span>
            </div>
            <div
              style={{
                display: "flex",
                color: "#708da6",
                fontSize: "14px",
                letterSpacing: "0.08em",
              }}
            >
              / SOFTWARE ENGINEER · BANGKOK
            </div>
          </div>

          {/* Center headline + pixel Problems */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div
              style={{
                display: "flex",
                fontSize: "68px",
                fontWeight: 300,
                letterSpacing: "-0.04em",
                lineHeight: 0.96,
                color: "#c0c7d1",
              }}
            >
              Build Systems.
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <div
                style={{
                  display: "flex",
                  fontSize: "68px",
                  fontWeight: 300,
                  letterSpacing: "-0.04em",
                  lineHeight: 0.96,
                  color: "#c0c7d1",
                }}
              >
                Solve
              </div>
              <svg
                width={PIXEL_PROBLEMS.width}
                height={PIXEL_PROBLEMS.height}
                viewBox={`0 0 ${PIXEL_PROBLEMS.width} ${PIXEL_PROBLEMS.height}`}
                style={{ display: "flex" }}
              >
                {PIXEL_PROBLEMS.rects.map((rect, index) => (
                  <rect
                    key={index}
                    x={rect.x}
                    y={rect.y}
                    width={rect.size}
                    height={rect.size}
                    fill="#fec97d"
                  />
                ))}
              </svg>
            </div>

            <div
              style={{
                display: "flex",
                marginTop: "14px",
                fontSize: "24px",
                fontWeight: 300,
                color: "#708da6",
                lineHeight: 1.35,
              }}
            >
              Pannawit Krutnak (Team) — Web, Mobile &amp; AI Systems
            </div>
          </div>

          {/* Bottom skill badges */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {BADGES.map((badge, index) => (
              <div
                key={badge}
                style={{
                  display: "flex",
                  padding: "7px 12px",
                  fontSize: "13px",
                  letterSpacing: "0.08em",
                  color: index % 2 === 0 ? "#75d1c4" : "#9372c9",
                  border: index % 2 === 0 ? "1px solid #75d1c4" : "1px dashed #9372c9",
                }}
              >
                {badge}
              </div>
            ))}
          </div>
        </div>

        {/* Right column (~44%) — Specimen plate holding SUNTUR artwork */}
        <div
          style={{
            width: "44%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              border: "1px solid #c0c7d1",
              background: "#c0c7d1",
              padding: "0 4px 4px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                height: "32px",
                padding: "0 10px",
                color: "#011627",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              <span>MIDNIGHT HORIZON</span>
              <span>[ FIG. 01 ]</span>
            </div>
            <img
              src={artSrc}
              width="468"
              height="310"
              alt="Midnight Horizon seascape illustration"
              style={{
                width: "100%",
                height: "310px",
                objectFit: "cover",
                display: "flex",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "12px",
              color: "#708da6",
              fontSize: "13px",
              letterSpacing: "0.06em",
            }}
          >
            <span>profile.teampk.site</span>
            <span style={{ color: "#fec97d" }}>amteamxmail@gmail.com</span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
