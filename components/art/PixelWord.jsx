"use client";

import { useEffect, useMemo, useState } from "react";

// Crisp 5x7 bitmap glyphs matching stripe.dev's amber pixel-block hero wordmark.
const GLYPHS = {
  P: [
    "11110",
    "10001",
    "10001",
    "11110",
    "10000",
    "10000",
    "10000",
  ],
  D: [
    "11110",
    "10001",
    "10001",
    "10001",
    "10001",
    "10001",
    "11110",
  ],
  r: [
    "00000",
    "00000",
    "10110",
    "11001",
    "10000",
    "10000",
    "10000",
  ],
  o: [
    "00000",
    "00000",
    "01110",
    "10001",
    "10001",
    "10001",
    "01110",
  ],
  b: [
    "10000",
    "10000",
    "11110",
    "10001",
    "10001",
    "10001",
    "11110",
  ],
  l: [
    "01100",
    "00100",
    "00100",
    "00100",
    "00100",
    "00100",
    "01110",
  ],
  e: [
    "00000",
    "00000",
    "01110",
    "10001",
    "11111",
    "10000",
    "01110",
  ],
  m: [
    "00000",
    "00000",
    "11010",
    "10101",
    "10101",
    "10101",
    "10001",
  ],
  s: [
    "00000",
    "00000",
    "01111",
    "10000",
    "01110",
    "00001",
    "11110",
  ],
  v: [
    "00000",
    "00000",
    "10001",
    "10001",
    "10001",
    "01010",
    "00100",
  ],
};

const CELL = 10;
const GAP = 1.6;
const STEP = CELL + GAP;
const LETTER_GAP = 10;

export default function PixelWord({ text = "Problems", className = "" }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      return;
    }
    const raf = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const { rects, width, height } = useMemo(() => {
    const items = [];
    let cursorX = 0;
    const rows = 7;

    for (let ci = 0; ci < text.length; ci++) {
      const ch = text[ci];
      const glyph = GLYPHS[ch];
      if (!glyph) {
        cursorX += 24;
        continue;
      }
      const cols = glyph[0].length;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (glyph[r][c] === "1") {
            const x = cursorX + c * STEP;
            const y = r * STEP;
            const delay = Math.min(760, ci * 55 + c * 18 + (rows - r) * 14);
            items.push({ key: `${ci}-${r}-${c}`, x, y, delay });
          }
        }
      }
      cursorX += cols * STEP + LETTER_GAP;
    }

    return {
      rects: items,
      width: Math.max(10, cursorX - LETTER_GAP),
      height: rows * STEP - GAP,
    };
  }, [text]);

  return (
    <span className={`sdev-pixel-word-wrap ${className}`.trim()}>
      <svg
        className="sdev-pixel-word"
        viewBox={`0 0 ${width} ${height}`}
        data-ready={ready ? "true" : "false"}
        aria-hidden="true"
      >
        {rects.map((rect) => (
          <rect
            key={rect.key}
            className="sdev-pixel-rect"
            x={rect.x}
            y={rect.y}
            width={CELL}
            height={CELL}
            style={{ transitionDelay: `${rect.delay}ms` }}
          />
        ))}
      </svg>
      <span className="sr-only">{text}</span>
    </span>
  );
}
