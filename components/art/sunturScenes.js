// Handcrafted 64x44 SUNTUR-inspired minimalist pixel-dot scenes
// Blending Night Owl twilight palettes and SUNTUR pastel gallery palettes
// with breathing 4x4 Bayer ordered dithering and living ambient motion.

export const GRID_W = 64;
export const GRID_H = 44;

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export const SCENE_META = {
  "midnight-horizon": {
    title: "MIDNIGHT HORIZON",
    paletteMode: "night",
    motionMode: "dither",
    bg: "#01111f",
  },
  "quiet-sky-birds": {
    title: "QUIET SKY · 25°C",
    paletteMode: "pastel",
    motionMode: "living",
    bg: "#e9ded4",
  },
  "station-rain": {
    title: "WAITING IN THE RAIN",
    paletteMode: "night",
    motionMode: "swarm",
    bg: "#011221",
  },
  "sea-train": {
    title: "COASTAL TRANSIT",
    paletteMode: "pastel",
    motionMode: "swarm",
    bg: "#dae4ea",
  },
  "blue-stairs": {
    title: "BETWEEN FLOORS",
    paletteMode: "pastel",
    motionMode: "swarm",
    bg: "#d9e3eb",
  },
  "lighthouse-signal": {
    title: "QUIET SIGNAL",
    paletteMode: "night",
    motionMode: "swarm",
    bg: "#011220",
  },
  "window-2am": {
    title: "LIGHT AT 2 AM",
    paletteMode: "night",
    motionMode: "swarm",
    bg: "#01111f",
  },
  "paper-boat": {
    title: "DRIFTING FORWARD",
    paletteMode: "pastel",
    motionMode: "dither",
    bg: "#e4e7e2",
  },
  "rooftop-twilight": {
    title: "TEXT ME WHEN YOU GET HOME",
    paletteMode: "pastel",
    motionMode: "dither",
    bg: "#1b2840",
  },
  "proj-blinkdx": {
    title: "BLINKDX · QUIET OBSERVATION",
    paletteMode: "night",
    motionMode: "dither",
    bg: "#011220",
  },
  "proj-bird-ai": {
    title: "WATCHING THE SKYLINE",
    paletteMode: "pastel",
    motionMode: "living",
    bg: "#e9ded4",
  },
  "proj-tedx": {
    title: "RED CIRCLE · EMPTY HALL",
    paletteMode: "night",
    motionMode: "swarm",
    bg: "#01111e",
  },
  "proj-ioss": {
    title: "CAMPUS COURTYARD",
    paletteMode: "pastel",
    motionMode: "dither",
    bg: "#e6ebe8",
  },
  "proj-openhouse": {
    title: "OPEN GATES · CAMPUS NIGHT",
    paletteMode: "night",
    motionMode: "swarm",
    bg: "#011220",
  },
  "proj-kliniek": {
    title: "QUIET WAITING ROOM",
    paletteMode: "pastel",
    motionMode: "dither",
    bg: "#e5ece9",
  },
};

export const PROJECT_COVER_SCENES = {
  6: "proj-blinkdx",
  5: "proj-bird-ai",
  4: "proj-tedx",
  3: "proj-ioss",
  2: "proj-openhouse",
  1: "proj-kliniek",
};

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function hash2d(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Pre-parsed color helper
const C = {
  // Night Owl SUNTUR
  nightDeep: hexToRgb("#011627"),
  nightAbyss: hexToRgb("#041c31"),
  nightSkyMid: hexToRgb("#0d2b45"),
  nightSkyLow: hexToRgb("#1b4260"),
  nightSeaDeep: hexToRgb("#061b2d"),
  nightSeaMid: hexToRgb("#0f314c"),
  nightWallDark: hexToRgb("#0a2034"),
  nightWallMid: hexToRgb("#133049"),
  nightWallLine: hexToRgb("#1d405e"),
  nightSil: hexToRgb("#081624"),
  fog: hexToRgb("#c0c7d1"),
  slate: hexToRgb("#708da6"),
  amber: hexToRgb("#fec97d"),
  amberWarm: hexToRgb("#fde4b4"),
  amberDim: hexToRgb("#c49354"),
  mint: hexToRgb("#75d1c4"),
  mintSoft: hexToRgb("#3e8b91"),
  lime: hexToRgb("#aae87b"),
  violet: hexToRgb("#9372c9"),

  // SUNTUR Pastel Gallery
  skyBlueTop: hexToRgb("#9dbcd4"),
  skyBlueMid: hexToRgb("#a9c3d9"),
  skyMist: hexToRgb("#d6dbe2"),
  skyBlush: hexToRgb("#ecd5cb"),
  skyCream: hexToRgb("#f4e7d8"),
  cloudCream: hexToRgb("#faf4ec"),
  pastelSeaTop: hexToRgb("#7da8b8"),
  pastelSeaDeep: hexToRgb("#5f8c9e"),
  pastelMint: hexToRgb("#d6e4e0"),
  pastelWater: hexToRgb("#92b8b6"),
  pastelWaterDeep: hexToRgb("#6e9699"),
  stoneWall: hexToRgb("#e9dfd3"),
  stoneShadow: hexToRgb("#c9bdb2"),
  stoneDeep: hexToRgb("#a99e96"),
  roofSlate: hexToRgb("#394b5e"),
  roofSlateDark: hexToRgb("#293847"),
  pastelInk: hexToRgb("#1f2c38"),
  pastelInkSoft: hexToRgb("#475c6e"),
  coralSoft: hexToRgb("#e4b2a1"),
  duskPeriwinkle: hexToRgb("#6d83aa"),
  duskLavender: hexToRgb("#a28db8"),
  duskAmber: hexToRgb("#f5d8b2"),
  trainBody: hexToRgb("#34475a"),
  trainStripe: hexToRgb("#d9e4ec"),
  tedRed: hexToRgb("#e05a47"),
  tedRedBright: hexToRgb("#f27d6b"),
  sageLeaf: hexToRgb("#6fa194"),
};

function setPx(buf, x, y, color, alpha = 1) {
  const ix = Math.round(x);
  const iy = Math.round(y);
  if (ix < 0 || ix >= GRID_W || iy < 0 || iy >= GRID_H) return;
  const idx = (iy * GRID_W + ix) * 4;
  if (alpha >= 0.999) {
    buf[idx] = color[0];
    buf[idx + 1] = color[1];
    buf[idx + 2] = color[2];
    buf[idx + 3] = 255;
  } else if (alpha > 0) {
    const inv = 1 - alpha;
    buf[idx] = Math.round(buf[idx] * inv + color[0] * alpha);
    buf[idx + 1] = Math.round(buf[idx + 1] * inv + color[1] * alpha);
    buf[idx + 2] = Math.round(buf[idx + 2] * inv + color[2] * alpha);
    buf[idx + 3] = 255;
  }
}

function fillRect(buf, x0, y0, w, h, color, alpha = 1) {
  for (let y = y0; y < y0 + h; y++) {
    for (let x = x0; x < x0 + w; x++) {
      setPx(buf, x, y, color, alpha);
    }
  }
}

// Ordered Bayer dithered multi-stop vertical gradient with subtle breathing wave
function fillDitherGradient(buf, yStart, yEnd, stops, t, breathAmp = 0.045) {
  const span = Math.max(1, yEnd - yStart);
  const n = stops.length - 1;
  for (let y = yStart; y < yEnd; y++) {
    const baseU = (y - yStart) / span;
    for (let x = 0; x < GRID_W; x++) {
      const wave =
        Math.sin(t * 0.7 + x * 0.11 + y * 0.08) * breathAmp +
        Math.cos(t * 0.45 - x * 0.06) * breathAmp * 0.5;
      const u = clamp01(baseU + wave) * n;
      const seg = Math.min(n - 1, Math.floor(u));
      const frac = u - seg;
      const threshold = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
      const color = frac > threshold ? stops[seg + 1] : stops[seg];
      setPx(buf, x, y, color, 1);
    }
  }
}

// Tiny iconic 2px-wide x 5px-tall solitary SUNTUR human silhouette
function drawTinyFigure(buf, x, footY, color, accent = null, scarfShift = 0) {
  // Head
  setPx(buf, x, footY - 4, color);
  // Torso
  setPx(buf, x, footY - 3, color);
  setPx(buf, x, footY - 2, color);
  // Slight shoulder pixel
  setPx(buf, x + 1, footY - 3, color, 0.45);
  // Legs
  setPx(buf, x, footY - 1, color);
  setPx(buf, x + 1, footY - 1, color);
  setPx(buf, x, footY, color);
  if (accent) {
    setPx(buf, x + 1 + scarfShift, footY - 3, accent, 0.92);
  }
}

function drawTinySittingFigure(buf, x, seatY, color, accent = null) {
  setPx(buf, x, seatY - 3, color);
  setPx(buf, x, seatY - 2, color);
  setPx(buf, x, seatY - 1, color);
  setPx(buf, x + 1, seatY - 1, color);
  setPx(buf, x + 1, seatY, color);
  if (accent) setPx(buf, x - 1, seatY - 2, accent, 0.9);
}

function drawTwinklingStars(buf, count, maxY, t, color) {
  for (let i = 0; i < count; i++) {
    const sx = Math.floor(hash2d(i * 3.1, 1.7) * GRID_W);
    const sy = Math.floor(hash2d(i * 7.3, 4.2) * maxY);
    const phase = hash2d(i, 9.9) * Math.PI * 2;
    const twinkle = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.4 + phase), 3);
    if (twinkle > 0.36) {
      setPx(buf, sx, sy, color, twinkle);
    }
  }
}

function drawCloud(buf, cx, cy, w, color, alpha = 0.9) {
  const half = Math.floor(w / 2);
  for (let dx = -half; dx <= half; dx++) {
    const x = Math.round(cx + dx);
    if (x < 0 || x >= GRID_W) continue;
    setPx(buf, x, cy, color, alpha);
    const norm = Math.abs(dx) / Math.max(1, half);
    if (norm < 0.7) setPx(buf, x, cy - 1, color, alpha * 0.95);
    if (norm < 0.35) setPx(buf, x, cy - 2, color, alpha * 0.85);
  }
}

function drawBird(buf, x, y, flap, color) {
  const ix = Math.round(x);
  const iy = Math.round(y);
  setPx(buf, ix, iy, color);
  if (flap) {
    setPx(buf, ix - 1, iy - 1, color);
    setPx(buf, ix + 1, iy - 1, color);
    setPx(buf, ix - 2, iy - 1, color, 0.65);
  } else {
    setPx(buf, ix - 1, iy, color);
    setPx(buf, ix + 1, iy + 1, color, 0.85);
    setPx(buf, ix - 2, iy + 1, color, 0.55);
  }
}

// ---------- Scene Renderers ----------

function renderMidnightHorizon(buf, t) {
  const horizon = 27;
  fillDitherGradient(buf, 0, horizon, [C.nightDeep, C.nightAbyss, C.nightSkyMid, C.nightSkyLow], t, 0.04);
  drawTwinklingStars(buf, 22, horizon - 3, t, C.fog);

  // Subtle pale halo & crescent amber moon
  const mx = 46;
  const my = 10;
  for (let dy = -6; dy <= 6; dy++) {
    for (let dx = -6; dx <= 6; dx++) {
      const dist = Math.hypot(dx, dy);
      if (dist <= 6 && dist > 3.1) {
        const thresh = (BAYER_4X4[(my + dy) & 3][(mx + dx) & 3] + 0.5) / 16;
        const glow = clamp01(1 - (dist - 3.1) / 3.2) * 0.42;
        if (glow > thresh * 0.55) setPx(buf, mx + dx, my + dy, C.amber, 0.28);
      }
      const inOuter = dist <= 3.15;
      const inCut = Math.hypot(dx - 1.35, dy + 0.65) <= 2.6;
      if (inOuter && !inCut) {
        setPx(buf, mx + dx, my + dy, dist < 2.2 ? C.amberWarm : C.amber);
      }
    }
  }

  // Calm midnight sea with horizon glint
  fillDitherGradient(buf, horizon, GRID_H, [C.nightSeaMid, C.nightSeaDeep, C.nightDeep], t * 0.9, 0.03);
  for (let x = 0; x < GRID_W; x++) {
    const shimmer = 0.2 + 0.16 * Math.sin(x * 0.45 + t * 1.3);
    setPx(buf, x, horizon, C.slate, shimmer);
  }

  // Shimmering vertical moon reflection on water
  for (let y = horizon + 1; y < GRID_H - 1; y++) {
    const rowNorm = (y - horizon) / (GRID_H - horizon);
    const sway = Math.round(Math.sin(t * 2.1 + y * 0.72) * (0.6 + rowNorm * 1.8));
    const spread = Math.max(1, Math.round(3.6 - rowNorm * 2.1));
    for (let dx = -spread; dx <= spread; dx++) {
      const wave = 0.5 + 0.5 * Math.sin(t * 2.8 + y * 1.3 + dx * 0.9);
      if (wave > 0.38 + rowNorm * 0.22) {
        const a = clamp01((1 - Math.abs(dx) / (spread + 1)) * (0.88 - rowNorm * 0.45));
        setPx(buf, mx + sway + dx, y, rowNorm < 0.28 ? C.amberWarm : C.amber, a);
      }
    }
  }

  // Minimalist pier on left
  fillRect(buf, 0, horizon + 1, 18, 2, C.nightSil);
  fillRect(buf, 0, horizon + 1, 18, 1, C.nightWallLine, 0.75);
  for (let px = 3; px <= 16; px += 5) {
    fillRect(buf, px, horizon + 3, 1, 5, C.nightSil);
  }

  // Solitary figure looking toward the moon with gently swaying amber scarf
  const scarf = Math.sin(t * 2.4) > 0.25 ? -1 : 0;
  drawTinyFigure(buf, 14, horizon, C.fog, C.amber, scarf);
}

function renderQuietSkyBirds(buf, t) {
  const parapetY = 34;
  fillDitherGradient(
    buf,
    0,
    parapetY,
    [C.skyBlueMid, C.skyMist, C.skyBlush, C.skyCream],
    t * 0.85,
    0.045
  );

  // Slow drifting soft clouds
  const c1 = ((t * 1.15) % (GRID_W + 24)) - 12;
  const c2 = ((t * 0.7 + 34) % (GRID_W + 28)) - 14;
  drawCloud(buf, c1, 10, 14, C.cloudCream, 0.85);
  drawCloud(buf, c2, 18, 10, C.cloudCream, 0.7);

  // Slender utility pole & gently dipping cable
  fillRect(buf, 11, 13, 1, parapetY - 13, C.pastelInkSoft);
  fillRect(buf, 8, 15, 7, 1, C.pastelInkSoft);
  for (let x = 0; x < 12; x++) {
    const sag = Math.round(Math.sin((x / 11) * Math.PI * 0.5) * 2.2);
    setPx(buf, x, 15 + sag, C.pastelInkSoft, 0.65);
  }
  for (let x = 12; x < GRID_W; x++) {
    const u = (x - 12) / (GRID_W - 12);
    const sag = Math.round(Math.sin(u * Math.PI) * 3.5);
    setPx(buf, x, 16 + sag, C.pastelInkSoft, 0.5);
  }

  // Flock of 6 pixel birds gliding left-to-right across the open sky
  const birds = [
    { offX: 0, y: 11, sp: 3.1, ph: 0.0 },
    { offX: 6, y: 8, sp: 3.1, ph: 0.9 },
    { offX: 11, y: 13, sp: 3.1, ph: 1.7 },
    { offX: 18, y: 9, sp: 3.1, ph: 2.5 },
    { offX: 25, y: 12, sp: 3.1, ph: 3.2 },
    { offX: 40, y: 21, sp: 2.3, ph: 1.2 },
  ];
  for (const b of birds) {
    const bx = ((t * b.sp + b.offX) % (GRID_W + 16)) - 8;
    const by = b.y + Math.sin(t * 1.6 + b.ph) * 0.9;
    const flap = Math.sin(t * 6.5 + b.ph) > 0;
    drawBird(buf, bx, by, flap, C.pastelInk);
  }

  // Minimal rooftop parapet & distant warm shadow
  fillRect(buf, 0, parapetY, GRID_W, 1, C.stoneWall);
  fillRect(buf, 0, parapetY + 1, GRID_W, GRID_H - parapetY - 1, C.roofSlate);
  fillRect(buf, 0, parapetY + 4, GRID_W, GRID_H - parapetY - 4, C.roofSlateDark);

  // Solitary figure looking up at the birds
  drawTinyFigure(buf, 47, parapetY - 1, C.pastelInk, C.coralSoft);
}

function renderStationRain(buf, t) {
  const groundY = 36;
  fillDitherGradient(buf, 0, groundY, [C.nightDeep, C.nightAbyss, C.nightSkyMid], t * 0.5, 0.03);

  // Quiet distant ground / street
  fillRect(buf, 0, groundY, GRID_W, GRID_H - groundY, C.nightSil);
  for (let x = 0; x < GRID_W; x++) {
    setPx(buf, x, groundY, C.nightWallLine, 0.85);
  }

  // Streetlamp pole on left-center casting warm dithered cone
  const lampX = 24;
  const lampY = 12;
  for (let y = lampY + 1; y < groundY; y++) {
    const u = (y - lampY) / (groundY - lampY);
    const halfW = 1 + u * 11.5;
    for (let dx = -Math.ceil(halfW); dx <= Math.ceil(halfW); dx++) {
      const dist = Math.abs(dx) / halfW;
      const strength = (1 - dist * dist) * (0.55 - u * 0.25);
      const thresh = (BAYER_4X4[y & 3][(lampX + dx) & 3] + 0.5) / 16;
      if (strength > thresh * 0.65) {
        setPx(buf, lampX + dx, y, C.amber, strength * 0.68);
      }
    }
  }
  fillRect(buf, lampX - 1, lampY, 3, 2, C.amberWarm);
  fillRect(buf, lampX, lampY + 2, 1, groundY - lampY - 2, C.nightWallLine);

  // Warm light puddle reflection on wet pavement
  for (let dx = -10; dx <= 10; dx++) {
    const a = clamp01(1 - Math.abs(dx) / 11) * (0.35 + 0.1 * Math.sin(t * 3.1 + dx));
    setPx(buf, lampX + dx, groundY + 1, C.amber, a);
    setPx(buf, lampX + dx, groundY + 2, C.amberDim, a * 0.55);
  }

  // Minimalist bus-stop shelter frame on right
  fillRect(buf, 37, 19, 19, 1, C.fog, 0.9);
  fillRect(buf, 37, 20, 1, groundY - 20, C.slate, 0.85);
  fillRect(buf, 55, 20, 1, groundY - 20, C.slate, 0.85);
  fillRect(buf, 41, 31, 10, 1, C.slate, 0.75); // bench

  // Solitary figure waiting under the shelter
  drawTinyFigure(buf, 46, groundY - 1, C.fog, C.mint);

  // Diagonal animated raindrops + ground splashes
  const drops = 34;
  for (let i = 0; i < drops; i++) {
    const seedX = hash2d(i * 4.7, 2.3) * (GRID_W + 18);
    const speed = 22 + hash2d(i, 8.1) * 16;
    const progress = (t * speed + hash2d(i, 5.5) * 80) % (groundY + 6);
    const rx = Math.floor(seedX - progress * 0.18) % GRID_W;
    const ry = Math.floor(progress);
    if (rx >= 0 && ry >= 0 && ry < groundY) {
      const col = Math.abs(rx - lampX) < 10 && ry > lampY ? C.amberWarm : C.mint;
      setPx(buf, rx, ry, col, 0.52);
      setPx(buf, rx, ry - 1, col, 0.25);
    }
    if (ry >= groundY - 1 && ry <= groundY) {
      setPx(buf, rx - 1, groundY - 1, C.fog, 0.45);
      setPx(buf, rx + 1, groundY - 1, C.fog, 0.45);
    }
  }
}

function renderSeaTrain(buf, t) {
  const horizon = 23;
  const bridgeY = 26;
  const wallY = 36;

  // Vast serene pastel sky
  fillDitherGradient(buf, 0, horizon, [C.skyBlueTop, C.skyMist, C.skyCream], t * 0.65, 0.04);
  drawCloud(buf, ((t * 0.8 + 18) % (GRID_W + 24)) - 12, 9, 16, C.cloudCream, 0.85);
  drawCloud(buf, ((t * 0.55 + 48) % (GRID_W + 20)) - 10, 15, 9, C.cloudCream, 0.68);

  // Calm pastel sea
  fillDitherGradient(buf, horizon, wallY, [C.pastelSeaTop, C.pastelSeaDeep], t * 0.9, 0.035);
  for (let i = 0; i < 16; i++) {
    const sx = Math.floor((hash2d(i, 3.3) * GRID_W + Math.sin(t + i) * 2) % GRID_W);
    const sy = bridgeY + 3 + Math.floor(hash2d(i, 7.1) * 6);
    setPx(buf, sx, sy, C.skyCream, 0.3 + 0.25 * Math.sin(t * 2 + i));
  }

  // Slender bridge & pillars across sea
  fillRect(buf, 0, bridgeY, GRID_W, 1, C.stoneWall);
  fillRect(buf, 0, bridgeY + 1, GRID_W, 1, C.roofSlate);
  for (let px = 6; px < GRID_W; px += 12) {
    fillRect(buf, px, bridgeY + 2, 1, wallY - (bridgeY + 2), C.roofSlateDark, 0.9);
  }

  // Moving 3-car minimalist train with glowing amber windows
  const trainLen = 30;
  const headX = ((t * 10.5) % (GRID_W + trainLen + 14)) - trainLen;
  for (let car = 0; car < 3; car++) {
    const cx = Math.floor(headX + car * 10);
    fillRect(buf, cx, bridgeY - 4, 9, 4, C.trainBody);
    fillRect(buf, cx, bridgeY - 1, 9, 1, C.trainStripe, 0.7);
    for (let wx = cx + 1; wx <= cx + 7; wx += 2) {
      setPx(buf, wx, bridgeY - 3, C.amberWarm, 0.92);
    }
  }

  // Foreground seawall + tiny solitary observer
  fillRect(buf, 0, wallY, GRID_W, 1, C.stoneWall);
  fillRect(buf, 0, wallY + 1, GRID_W, GRID_H - wallY - 1, C.roofSlateDark);
  drawTinyFigure(buf, 13, wallY - 1, C.pastelInk, C.amber);
}

function renderBlueStairs(buf, t) {
  // Iconic SUNTUR pastel sky upper left
  fillDitherGradient(buf, 0, 32, [C.skyBlueTop, C.skyMist, C.cloudCream], t * 0.6, 0.04);
  drawCloud(buf, ((t * 0.9 + 8) % 44) - 8, 7, 13, C.cloudCream, 0.88);

  // Monumental warm stone architectural wall angled from lower-left up to right
  for (let y = 0; y < GRID_H; y++) {
    for (let x = 0; x < GRID_W; x++) {
      const diag = 44 - y * 0.95;
      if (x >= diag) {
        const sunShift = Math.sin(t * 0.35) * 2.2;
        const inShadow = x + y * 0.55 > 58 + sunShift;
        if (inShadow) {
          const thresh = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
          const edge = clamp01((x + y * 0.55 - (56 + sunShift)) / 5);
          setPx(buf, x, y, edge > thresh ? C.stoneShadow : C.stoneWall);
        } else {
          setPx(buf, x, y, C.stoneWall);
        }
      }
    }
  }

  // Stepped minimalist staircase climbing bottom-left to upper-right
  const steps = 11;
  for (let s = 0; s < steps; s++) {
    const sx = 6 + s * 4;
    const sy = 41 - s * 3;
    fillRect(buf, sx, sy, 5, GRID_H - sy, C.stoneDeep);
    fillRect(buf, sx, sy, 5, 1, C.cloudCream, 0.92);
  }

  // Tiny solitary figure pausing halfway up the stairs
  const figStep = 5;
  const fx = 6 + figStep * 4 + 2;
  const fy = 41 - figStep * 3 - 1;
  setPx(buf, fx + 1, fy, C.stoneShadow, 0.8);
  drawTinyFigure(buf, fx, fy, C.pastelInk, C.coralSoft);
}

function renderLighthouseSignal(buf, t) {
  const seaY = 29;
  fillDitherGradient(buf, 0, seaY, [C.nightDeep, C.nightAbyss, C.nightSkyMid], t * 0.55, 0.03);
  drawTwinklingStars(buf, 20, seaY - 5, t, C.fog);

  // Rotating / sweeping mint-teal light beam from lighthouse lantern
  const lx = 50;
  const ly = 16;
  const sweepAngle = Math.PI + Math.sin(t * 0.65) * 0.34;
  for (let y = 0; y < seaY + 2; y++) {
    for (let x = 0; x < lx; x++) {
      const dx = x - lx;
      const dy = y - ly;
      const dist = Math.hypot(dx, dy);
      if (dist > 46 || dist < 1.5) continue;
      const ang = Math.atan2(dy, dx);
      const diff = Math.abs(Math.atan2(Math.sin(ang - sweepAngle), Math.cos(ang - sweepAngle)));
      const cone = 0.24;
      if (diff < cone) {
        const strength = (1 - diff / cone) * (1 - dist / 48) * 0.72;
        const thresh = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
        if (strength > thresh * 0.58) {
          setPx(buf, x, y, dist < 14 ? C.amberWarm : C.mint, strength * 0.75);
        }
      }
    }
  }

  // Calm dark sea + sweeping mint reflection
  fillDitherGradient(buf, seaY, GRID_H, [C.nightSeaMid, C.nightDeep], t * 0.75, 0.03);
  for (let x = 0; x < 44; x++) {
    const shimmer = 0.16 + 0.24 * Math.sin(t * 1.4 + x * 0.3);
    if (shimmer > 0.25) setPx(buf, x, seaY + 1 + (x % 3), C.mintSoft, shimmer);
  }

  // Distant left headland with tiny figure
  fillRect(buf, 0, seaY - 2, 13, GRID_H - (seaY - 2), C.nightSil);
  fillRect(buf, 13, seaY, 4, GRID_H - seaY, C.nightSil);
  drawTinyFigure(buf, 9, seaY - 3, C.fog, C.mint);

  // Right rock spit & slender minimalist lighthouse
  fillRect(buf, 43, seaY - 1, 21, GRID_H - (seaY - 1), C.nightSil);
  fillRect(buf, 49, 17, 3, 12, C.fog);
  fillRect(buf, 49, 21, 3, 2, C.mintSoft);
  fillRect(buf, 49, 15, 3, 2, C.amberWarm);
  setPx(buf, 50, 14, C.nightWallLine);
}

function renderWindow2Am(buf, t) {
  // Deep starry night sky
  fillDitherGradient(buf, 0, GRID_H, [C.nightDeep, C.nightAbyss, C.nightSkyMid], t * 0.5, 0.03);
  drawTwinklingStars(buf, 28, 28, t, C.fog);

  // Periodic delicate shooting star across upper-right sky
  const cycle = t % 6.2;
  if (cycle < 1.35) {
    const p = cycle / 1.35;
    const headX = 61 - p * 28;
    const headY = 3 + p * 15;
    for (let k = 0; k < 5; k++) {
      setPx(buf, headX + k * 1.2, headY - k * 0.65, k === 0 ? C.amberWarm : C.fog, 1 - k * 0.2);
    }
  }

  // Monumental quiet minimalist building wall (left & bottom)
  const wallTop = 14;
  const wallRight = 40;
  fillRect(buf, 0, wallTop, wallRight, GRID_H - wallTop, C.nightWallDark);
  fillRect(buf, 0, wallTop, wallRight, 1, C.slate, 0.6);
  fillRect(buf, wallRight - 1, wallTop, 1, GRID_H - wallTop, C.nightWallLine, 0.8);

  // Subtle architectural mortar lines
  for (let y = wallTop + 6; y < GRID_H; y += 6) {
    for (let x = 0; x < wallRight - 1; x++) {
      setPx(buf, x, y, C.nightWallMid, 0.5);
    }
  }

  // One glowing warm 2 AM window + soft Bayer glow halo
  const wx = 19;
  const wy = 23;
  const ww = 9;
  const wh = 9;
  const pulse = 0.88 + 0.12 * Math.sin(t * 1.8);
  for (let y = wy - 5; y < wy + wh + 5; y++) {
    for (let x = wx - 5; x < wx + ww + 5; x++) {
      if (x >= wx && x < wx + ww && y >= wy && y < wy + wh) continue;
      if (x < 0 || x >= wallRight - 1 || y < wallTop + 1 || y >= GRID_H) continue;
      const d = Math.hypot(
        Math.max(0, wx - x, x - (wx + ww - 1)),
        Math.max(0, wy - y, y - (wy + wh - 1))
      );
      const glow = clamp01(1 - d / 5.4) * 0.55 * pulse;
      const thresh = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
      if (glow > thresh * 0.6) setPx(buf, x, y, C.amberDim, 0.42);
    }
  }
  fillRect(buf, wx, wy, ww, wh, C.amber);
  fillRect(buf, wx + 1, wy + 1, ww - 2, wh - 2, C.amberWarm);
  // Subtle window mullion cross & tiny silhouette at desk
  fillRect(buf, wx + 4, wy, 1, wh, C.amberDim, 0.65);
  fillRect(buf, wx, wy + 5, ww, 1, C.amberDim, 0.65);
  drawTinySittingFigure(buf, wx + 2, wy + wh - 1, C.nightSil);
}

function renderPaperBoat(buf, t) {
  const horizon = 22;
  fillDitherGradient(buf, 0, horizon, [C.pastelMint, C.skyCream], t * 0.65, 0.045);
  fillDitherGradient(buf, horizon, GRID_H, [C.pastelWater, C.pastelWaterDeep], t * 0.85, 0.04);

  // Subtle horizon sheen
  for (let x = 0; x < GRID_W; x++) {
    setPx(buf, x, horizon, C.cloudCream, 0.45);
  }

  // Drifting minimalist white/cream paper boat + ripples
  const bx = 24 + Math.sin(t * 0.42) * 10 + 8;
  const by = 29 + (Math.sin(t * 1.9) > 0.4 ? -1 : 0);
  // Hull
  fillRect(buf, Math.round(bx) - 3, by, 7, 1, C.cloudCream);
  fillRect(buf, Math.round(bx) - 2, by + 1, 5, 1, C.skyMist);
  // Sail triangle
  setPx(buf, Math.round(bx), by - 1, C.cloudCream);
  setPx(buf, Math.round(bx) - 1, by - 1, C.cloudCream);
  setPx(buf, Math.round(bx) + 1, by - 1, C.skyMist);
  setPx(buf, Math.round(bx), by - 2, C.cloudCream);
  setPx(buf, Math.round(bx), by - 3, C.cloudCream);
  // Ripples
  const ripOff = Math.round((t * 4) % 4);
  setPx(buf, Math.round(bx) - 4 - ripOff, by + 2, C.cloudCream, 0.55);
  setPx(buf, Math.round(bx) + 4 + ripOff, by + 2, C.cloudCream, 0.45);

  // Minimalist pier corner & tiny sitting figure
  fillRect(buf, 0, 34, 15, 2, C.roofSlateDark);
  fillRect(buf, 0, 36, 15, 8, C.pastelWaterDeep, 0.5);
  drawTinySittingFigure(buf, 11, 33, C.pastelInk, C.amber);
}

function renderRooftopTwilight(buf, t) {
  const parapetY = 36;
  const railY = 31;

  // 1. Calm twilight dusk sky
  fillDitherGradient(
    buf,
    0,
    railY,
    [C.nightSkyMid, C.duskPeriwinkle, C.duskLavender, C.coralSoft, C.duskAmber],
    t * 0.5,
    0.025
  );
  // Continue soft horizon glow behind the railing bars
  fillDitherGradient(
    buf,
    railY,
    parapetY,
    [C.coralSoft, C.duskAmber],
    t * 0.4,
    0.02
  );
  drawTwinklingStars(buf, 10, 12, t, C.cloudCream);

  // Crisp crescent moon in upper-right sky
  const mcx = 52;
  const mcy = 7;
  for (let y = mcy - 4; y <= mcy + 4; y++) {
    for (let x = mcx - 4; x <= mcx + 4; x++) {
      const outer = Math.hypot(x - mcx, y - mcy);
      const cutout = Math.hypot(x - (mcx + 1.8), y - (mcy - 0.8));
      if (outer <= 3.4 && cutout > 3.0) {
        setPx(buf, x, y, outer < 2.6 ? C.cloudCream : C.duskAmber, 0.96);
      }
    }
  }

  // 2. Distant twilight skyline & cozy pitched-roof home on the right
  fillRect(buf, 0, 26, 5, 10, C.roofSlate);
  fillRect(buf, 5, 29, 6, 7, C.roofSlate);
  setPx(buf, 2, 28, C.amberDim, 0.8);
  setPx(buf, 7, 31, C.amberDim, 0.65);

  fillRect(buf, 26, 28, 6, 8, C.roofSlate);
  fillRect(buf, 32, 25, 7, 11, C.roofSlate);
  fillRect(buf, 39, 29, 6, 7, C.roofSlate);
  setPx(buf, 28, 30, C.amberDim, 0.7);
  setPx(buf, 34, 27, C.amber, 0.75);
  setPx(buf, 36, 30, C.amberDim, 0.65);
  setPx(buf, 41, 31, C.amberDim, 0.6);

  fillRect(buf, 59, 27, 5, 9, C.roofSlate);
  setPx(buf, 61, 29, C.amberDim, 0.7);

  // Pitched-roof house (x = 46..58)
  fillRect(buf, 55, 24, 2, 3, C.roofSlateDark); // chimney
  for (let row = 0; row <= 5; row++) {
    const xStart = 52 - row - (row === 5 ? 1 : 0);
    const width = row * 2 + 1 + (row === 5 ? 2 : 0);
    fillRect(buf, xStart, 23 + row, width, 1, C.roofSlateDark);
  }
  fillRect(buf, 47, 28, 11, 8, C.roofSlateDark);
  // Warm glowing 3x3 window with subtle pulsing halo
  const homeGlow = 0.82 + 0.18 * Math.sin(t * 1.8);
  fillRect(buf, 50, 29, 5, 5, C.amber, 0.18 * homeGlow);
  fillRect(buf, 51, 30, 3, 3, C.amberWarm, homeGlow);
  setPx(buf, 52, 31, C.cloudCream, homeGlow * 0.75);

  // 3. Foreground rooftop railing & parapet
  fillRect(buf, 0, railY, GRID_W, 1, C.roofSlateDark);
  for (let x = 0; x < GRID_W; x++) {
    setPx(buf, x, railY, C.slate, 0.35);
  }
  for (let x = 4; x < GRID_W; x += 6) {
    fillRect(buf, x, railY + 1, 1, parapetY - railY - 1, C.roofSlateDark);
  }
  fillRect(buf, 0, parapetY, GRID_W, GRID_H - parapetY, C.nightWallDark);
  fillRect(buf, 0, parapetY, GRID_W, 1, C.stoneShadow, 0.35);

  // 4. Readable silhouette of a person at the railing holding a glowing phone
  const px = 14;
  // Head (3x3)
  fillRect(buf, px + 1, 21, 3, 3, C.nightSil);
  // Neck
  setPx(buf, px + 2, 24, C.nightSil);
  // Shoulders & jacketed torso
  fillRect(buf, px, 25, 5, 3, C.nightSil);
  fillRect(buf, px, 28, 4, 8, C.nightSil);
  // Extended forearm & hand
  fillRect(buf, px + 4, 29, 2, 2, C.nightSil);

  // Glowing phone
  const phonePulse = 0.8 + 0.2 * Math.sin(t * 2.4);
  fillRect(buf, px + 7, 27, 1, 3, C.pastelInk); // phone frame
  fillRect(buf, px + 6, 27, 1, 3, C.mint, 0.9 * phonePulse); // screen glow
  setPx(buf, px + 6, 28, C.cloudCream, phonePulse);

  // Soft phone screen light hitting face, shoulder, and hand
  setPx(buf, px + 3, 22, C.mint, 0.28 * phonePulse);
  setPx(buf, px + 3, 23, C.cloudCream, 0.34 * phonePulse);
  setPx(buf, px + 4, 27, C.mint, 0.24 * phonePulse);
  setPx(buf, px + 5, 27, C.cloudCream, 0.22 * phonePulse);
  setPx(buf, px + 5, 28, C.mint, 0.36 * phonePulse);
  setPx(buf, px + 4, 29, C.cloudCream, 0.26 * phonePulse);

  // 5. Crisp pixel speech bubble with animated typing dots
  const bx = 24;
  const by = 10;
  const bw = 16;
  const bh = 8;
  for (let y = by; y < by + bh; y++) {
    for (let x = bx; x < bx + bw; x++) {
      const isCorner =
        (x === bx || x === bx + bw - 1) && (y === by || y === by + bh - 1);
      if (isCorner) continue;
      setPx(buf, x, y, y === by + bh - 1 ? C.skyMist : C.cloudCream, 0.98);
    }
  }
  // Speech bubble tail pointing down-left toward the phone
  setPx(buf, bx + 2, by + bh, C.cloudCream, 0.98);
  setPx(buf, bx + 3, by + bh, C.cloudCream, 0.98);
  setPx(buf, bx + 1, by + bh + 1, C.cloudCream, 0.96);
  setPx(buf, bx, by + bh + 2, C.skyMist, 0.9);

  // Three symmetric 2x2 animated typing dots (calm 2.4s loop)
  const phase = t % 2.4;
  const dotXs = [27, 31, 35];
  dotXs.forEach((dx, idx) => {
    const start = idx * 0.45;
    const local = phase - start;
    const active = local >= 0 && local < 0.5;
    const dy = active ? by + 2 : by + 3;
    const color = active ? C.mintSoft : C.roofSlate;
    fillRect(buf, dx, dy, 2, 2, color, 1);
  });
}

// ---------- Project Cover Scenes (Work / Selected Work) ----------

// Project 6: BlinkDx — Night Owl SUNTUR · Blinking minimalist eye aperture & calm telemetry horizon
function renderProjBlinkDx(buf, t) {
  const floorY = 34;
  fillDitherGradient(
    buf,
    0,
    floorY,
    [C.nightDeep, C.nightAbyss, C.nightSkyMid, C.nightSkyLow],
    t * 0.65,
    0.04
  );
  drawTwinklingStars(buf, 18, 22, t, C.fog);

  // Smooth periodic blink curve (open most of the time, closes every ~4.5s)
  const cycle = t % 4.5;
  let openness = 1;
  if (cycle > 3.7 && cycle < 4.25) {
    const bp = (cycle - 3.7) / 0.55;
    openness = Math.max(0.08, Math.abs(Math.cos(bp * Math.PI)));
  }

  // Minimalist glowing eye aperture floating in upper negative space
  const ecx = 32;
  const ecy = 15;
  const halfW = 14;
  const halfH = 6.2 * openness;

  // Soft Bayer halo around iris
  for (let y = ecy - 8; y <= ecy + 8; y++) {
    for (let x = ecx - 16; x <= ecx + 16; x++) {
      const dist = Math.hypot((x - ecx) / 1.4, y - ecy);
      if (dist < 10 && dist > 3.6) {
        const thresh = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
        const glow = clamp01(1 - (dist - 3.6) / 6.4) * 0.28 * openness;
        if (glow > thresh * 0.7) setPx(buf, x, y, C.mintSoft, 0.35);
      }
    }
  }

  // Crisp fog-silver eye arc
  for (let dx = -halfW; dx <= halfW; dx++) {
    const nx = dx / halfW;
    const curve = Math.max(0, 1 - nx * nx) * halfH;
    const topY = Math.round(ecy - curve);
    const botY = Math.round(ecy + curve);
    setPx(buf, ecx + dx, topY, C.fog, 0.92);
    setPx(buf, ecx + dx, botY, C.fog, 0.72);
  }

  // Mint & warm amber iris when open
  if (openness > 0.28) {
    const ir = 3.1;
    for (let dy = -3; dy <= 3; dy++) {
      for (let dx = -3; dx <= 3; dx++) {
        if (Math.abs(dy) > Math.max(0, (1 - (dx / halfW) * (dx / halfW)) * halfH - 0.5)) {
          continue;
        }
        const d = Math.hypot(dx, dy);
        if (d <= ir) {
          if (d < 1.25) setPx(buf, ecx + dx, ecy + dy, C.nightSil);
          else if (d < 2.2) setPx(buf, ecx + dx, ecy + dy, C.amberWarm, 0.92);
          else setPx(buf, ecx + dx, ecy + dy, C.mint, 0.85);
        }
      }
    }
    setPx(buf, ecx + 1, ecy - 1, C.cloudCream, 0.95);
  }

  // Subtle horizontal telemetry wave across horizon
  for (let x = 0; x < GRID_W; x++) {
    const spike =
      Math.abs(((x - Math.floor(t * 9)) % 34 + 34) % 34 - 17) < 2
        ? Math.round(Math.sin(t * 4 + x * 1.1) * 2.5)
        : 0;
    const wy = floorY - 4 + (spike ? -Math.abs(spike) : Math.round(Math.sin(x * 0.25 + t) * 0.4));
    setPx(buf, x, wy, spike ? C.amber : C.mint, spike ? 0.92 : 0.34);
  }

  // Minimalist terrace & solitary observer looking up
  fillRect(buf, 0, floorY, GRID_W, 1, C.nightWallLine, 0.8);
  fillRect(buf, 0, floorY + 1, GRID_W, GRID_H - floorY - 1, C.nightSil);
  drawTinyFigure(buf, 20, floorY - 1, C.fog, C.mint);
}

// Project 5: AI-Powered Bird Detection — SUNTUR Pastel Gallery · Flock + mint tracking bracket
function renderProjBirdAI(buf, t) {
  const railY = 33;
  fillDitherGradient(
    buf,
    0,
    railY,
    [C.skyBlueTop, C.skyMist, C.skyBlush, C.skyCream],
    t * 0.7,
    0.045
  );
  drawCloud(buf, ((t * 0.9 + 10) % (GRID_W + 22)) - 11, 10, 14, C.cloudCream, 0.85);
  drawCloud(buf, ((t * 0.55 + 42) % (GRID_W + 24)) - 12, 18, 10, C.cloudCream, 0.65);

  const birds = [
    { offX: 20, y: 12, sp: 4.2, ph: 0.0, tracked: true },
    { offX: 8, y: 15, sp: 4.2, ph: 1.0 },
    { offX: 30, y: 16, sp: 4.2, ph: 2.1 },
    { offX: 14, y: 9, sp: 4.2, ph: 3.1 },
    { offX: 46, y: 20, sp: 3.0, ph: 1.6 },
  ];

  for (const b of birds) {
    const bx = ((t * b.sp + b.offX) % (GRID_W + 16)) - 8;
    const by = b.y + Math.sin(t * 1.9 + b.ph) * 1.1;
    const flap = Math.sin(t * 7.2 + b.ph) > 0;
    drawBird(buf, bx, by, flap, C.pastelInk);

    // Delicate 4-corner mint-teal AI detection bracket tracking lead bird
    if (b.tracked) {
      const lx = Math.round(bx) - 5;
      const rx = Math.round(bx) + 5;
      const ty = Math.round(by) - 4;
      const dy = Math.round(by) + 4;
      const bracketCol = C.mintSoft;
      // Top-left
      setPx(buf, lx, ty, bracketCol); setPx(buf, lx + 1, ty, bracketCol); setPx(buf, lx, ty + 1, bracketCol);
      // Top-right
      setPx(buf, rx, ty, bracketCol); setPx(buf, rx - 1, ty, bracketCol); setPx(buf, rx, ty + 1, bracketCol);
      // Bottom-left
      setPx(buf, lx, dy, bracketCol); setPx(buf, lx + 1, dy, bracketCol); setPx(buf, lx, dy - 1, bracketCol);
      // Bottom-right
      setPx(buf, rx, dy, bracketCol); setPx(buf, rx - 1, dy, bracketCol); setPx(buf, rx, dy - 1, bracketCol);
      // Subtle lock dot
      if (Math.sin(t * 4.5) > 0) setPx(buf, rx + 2, ty, C.amber);
    }
  }

  // Low observation post on left & perimeter rail
  fillRect(buf, 0, railY, GRID_W, 1, C.stoneWall);
  fillRect(buf, 0, railY + 1, GRID_W, GRID_H - railY - 1, C.roofSlate);
  fillRect(buf, 0, railY + 5, GRID_W, GRID_H - railY - 5, C.roofSlateDark);
  for (let x = 2; x < GRID_W; x += 6) {
    fillRect(buf, x, railY - 4, 1, 4, C.pastelInkSoft, 0.7);
  }
  fillRect(buf, 0, railY - 4, GRID_W, 1, C.pastelInkSoft, 0.65);

  // Solitary observer watching from the fence
  drawTinyFigure(buf, 49, railY - 1, C.pastelInk, C.mintSoft);
}

// Project 4: TEDx Mahidol University — Night Owl SUNTUR + Coral-Red Circle Stage
function renderProjTedx(buf, t) {
  const stageY = 32;
  fillDitherGradient(buf, 0, stageY, [C.nightDeep, C.nightAbyss, C.nightWallDark], t * 0.45, 0.025);

  // Soft Bayer-dithered overhead spotlight beam
  const cx = 32;
  for (let y = 0; y < stageY + 5; y++) {
    const u = y / (stageY + 5);
    const halfW = 1.8 + u * 16;
    for (let dx = -Math.ceil(halfW); dx <= Math.ceil(halfW); dx++) {
      const dist = Math.abs(dx) / halfW;
      const strength = (1 - dist * dist) * (0.48 - u * 0.14);
      const thresh = (BAYER_4X4[y & 3][(cx + dx) & 3] + 0.5) / 16;
      if (strength > thresh * 0.68) {
        setPx(buf, cx + dx, y, y < 14 ? C.amberWarm : C.fog, strength * 0.42);
      }
    }
  }

  // Quiet auditorium floor
  fillRect(buf, 0, stageY, GRID_W, GRID_H - stageY, C.nightSil);
  fillRect(buf, 0, stageY, GRID_W, 1, C.nightWallLine, 0.7);

  // Iconic crimson/coral-red circular stage rug (ellipse in perspective)
  const rcx = 32;
  const rcy = 36;
  for (let dy = -3; dy <= 3; dy++) {
    for (let dx = -14; dx <= 14; dx++) {
      const norm = (dx * dx) / (14 * 14) + (dy * dy) / (3.4 * 3.4);
      if (norm <= 1) {
        setPx(buf, rcx + dx, rcy + dy, norm < 0.45 ? C.tedRedBright : C.tedRed, 0.96);
      }
    }
  }

  // Tiny drifting light motes inside spotlight beam
  for (let i = 0; i < 12; i++) {
    const mx = cx + Math.sin(t * 0.8 + i * 2.1) * (4 + (i % 5) * 2.2);
    const my = 32 - ((t * (1.8 + (i % 3) * 0.7) + i * 5) % 28);
    setPx(buf, mx, my, C.amberWarm, 0.45 + 0.35 * Math.sin(t * 2 + i));
  }

  // Solitary speaker standing calmly on the red circle with warm spark above
  drawTinyFigure(buf, 31, 35, C.fog, C.amber);
  const spark = 0.6 + 0.4 * Math.sin(t * 2.8);
  setPx(buf, 31, 28, C.amberWarm, spark);
}

// Project 3: ICT One Stop Services — SUNTUR Pastel Morning Campus Courtyard
function renderProjIoss(buf, t) {
  const groundY = 33;
  fillDitherGradient(
    buf,
    0,
    groundY,
    [C.skyBlueMid, C.pastelMint, C.skyCream],
    t * 0.6,
    0.04
  );
  drawCloud(buf, ((t * 0.75 + 14) % (GRID_W + 22)) - 11, 8, 15, C.cloudCream, 0.88);

  // Minimalist warm-stone campus pavilion colonnade on left/center
  const wallTop = 17;
  fillRect(buf, 4, wallTop, 36, groundY - wallTop, C.stoneWall);
  fillRect(buf, 2, wallTop - 1, 40, 2, C.stoneShadow);
  fillRect(buf, 4, wallTop + 1, 36, 1, C.cloudCream, 0.8);

  // Clean architectural arches with soft interior depth
  for (let ax = 8; ax <= 32; ax += 9) {
    fillRect(buf, ax, wallTop + 5, 5, groundY - (wallTop + 5), C.stoneDeep);
    setPx(buf, ax + 1, wallTop + 4, C.stoneDeep);
    setPx(buf, ax + 2, wallTop + 4, C.stoneDeep);
    setPx(buf, ax + 3, wallTop + 4, C.stoneDeep);
  }

  // Slender stylized pixel tree on right with gently swaying sage leaves
  const sway = Math.round(Math.sin(t * 1.4) * 0.7);
  fillRect(buf, 52, 23, 1, groundY - 23, C.roofSlate);
  for (let dy = -5; dy <= 3; dy++) {
    for (let dx = -5; dx <= 5; dx++) {
      if (Math.hypot(dx, dy * 1.15) <= 4.7) {
        const col = dy < -1 ? C.mint : dy < 2 ? C.sageLeaf : C.pastelWaterDeep;
        setPx(buf, 52 + dx + (dy < 0 ? sway : 0), 19 + dy, col, 0.92);
      }
    }
  }

  // Sunlit walkway & two tiny student figures
  fillRect(buf, 0, groundY, GRID_W, 1, C.cloudCream);
  fillRect(buf, 0, groundY + 1, GRID_W, GRID_H - groundY - 1, C.stoneShadow);
  fillRect(buf, 0, groundY + 4, GRID_W, GRID_H - groundY - 4, C.stoneDeep);

  const walkerX = 24 + Math.sin(t * 0.35) * 8;
  drawTinyFigure(buf, Math.round(walkerX), groundY, C.pastelInk, C.amber);
  drawTinyFigure(buf, Math.round(walkerX) + 5, groundY, C.pastelInk, C.mintSoft);
}

// Project 2: MUICT Openhouse — Night Owl SUNTUR · Glowing Glass Entrance & Visitors
function renderProjOpenhouse(buf, t) {
  const groundY = 34;
  fillDitherGradient(buf, 0, groundY, [C.nightDeep, C.nightAbyss, C.nightSkyLow], t * 0.55, 0.035);
  drawTwinklingStars(buf, 22, 18, t, C.fog);

  // Dark courtyard ground
  fillRect(buf, 0, groundY, GRID_W, GRID_H - groundY, C.nightSil);
  fillRect(buf, 0, groundY, GRID_W, 1, C.nightWallLine, 0.85);

  // Minimalist glowing glass entrance pavilion on right
  const bx = 35;
  const by = 16;
  const bw = 24;
  const bh = groundY - by;
  fillRect(buf, bx, by, bw, bh, C.nightWallDark);
  fillRect(buf, bx - 1, by, bw + 2, 2, C.fog, 0.85);

  // Soft warm amber doorway glow spilling across courtyard
  for (let y = groundY; y < GRID_H - 1; y++) {
    const u = (y - groundY) / (GRID_H - groundY);
    for (let dx = -12; dx <= 16; dx++) {
      const gx = bx + 11 + dx;
      const dist = Math.abs(dx - u * -6) / (10 + u * 10);
      if (dist < 1) {
        const thresh = (BAYER_4X4[y & 3][gx & 3] + 0.5) / 16;
        const a = (1 - dist) * (0.42 - u * 0.16);
        if (a > thresh * 0.6) setPx(buf, gx, y, C.amberDim, 0.45);
      }
    }
  }

  // Tall glowing glass panes
  fillRect(buf, bx + 3, by + 4, 5, bh - 4, C.mintSoft, 0.72);
  fillRect(buf, bx + 10, by + 4, 5, bh - 4, C.amber, 0.92);
  fillRect(buf, bx + 11, by + 5, 3, bh - 6, C.amberWarm, 0.95);
  fillRect(buf, bx + 17, by + 4, 4, bh - 4, C.mintSoft, 0.65);

  // Subtle welcoming visitors strolling toward the lit doorway
  for (let i = 0; i < 3; i++) {
    const p = ((t * 0.18 + i * 0.33) % 1);
    const vx = 6 + p * 34;
    if (vx < bx + 9) {
      drawTinyFigure(buf, Math.round(vx), groundY - 1, C.fog, i === 1 ? C.amber : C.mint);
    }
  }
}

// Project 1: Kliniek Application — SUNTUR Pastel Mint/Cream · Quiet Waiting Room
function renderProjKliniek(buf, t) {
  // Calm minimalist pastel room wall
  fillRect(buf, 0, 0, GRID_W, 33, C.stoneWall);
  fillRect(buf, 0, 33, GRID_W, GRID_H - 33, C.stoneShadow);
  fillRect(buf, 0, 33, GRID_W, 1, C.cloudCream, 0.9);

  // Wide horizontal window looking out at serene pastel mint sky
  const wx = 10;
  const wy = 7;
  const ww = 44;
  const wh = 19;
  for (let y = wy; y < wy + wh; y++) {
    const baseU = (y - wy) / wh;
    for (let x = wx; x < wx + ww; x++) {
      const wave = Math.sin(t * 0.65 + x * 0.1) * 0.045;
      const u = clamp01(baseU + wave) * 2;
      const seg = Math.min(1, Math.floor(u));
      const frac = u - seg;
      const thresh = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
      const stops = [C.skyBlueMid, C.pastelMint, C.cloudCream];
      setPx(buf, x, y, frac > thresh ? stops[seg + 1] : stops[seg]);
    }
  }
  // Slowly drifting tiny cloud inside window frame
  const cX = wx + 8 + ((t * 1.4) % (ww - 16));
  drawCloud(buf, cX, wy + 7, 9, C.cloudCream, 0.9);
  // Crisp thin window frame & mullion
  fillRect(buf, wx - 1, wy - 1, ww + 2, 1, C.stoneDeep);
  fillRect(buf, wx - 1, wy + wh, ww + 2, 1, C.cloudCream);
  fillRect(buf, wx - 1, wy, 1, wh, C.stoneShadow);
  fillRect(buf, wx + ww, wy, 1, wh, C.stoneShadow);
  fillRect(buf, wx + 22, wy, 1, wh, C.stoneWall, 0.8);

  // Slender waiting bench
  fillRect(buf, 16, 32, 24, 1, C.roofSlate);
  fillRect(buf, 19, 33, 1, 3, C.roofSlateDark);
  fillRect(buf, 36, 33, 1, 3, C.roofSlateDark);

  // Tiny potted sage plant on the right
  fillRect(buf, 50, 32, 4, 3, C.coralSoft);
  setPx(buf, 51, 30, C.sageLeaf);
  setPx(buf, 52, 29, C.mint);
  setPx(buf, 53, 30, C.sageLeaf);
  setPx(buf, 51, 31, C.pastelWaterDeep);
  setPx(buf, 52, 31, C.sageLeaf);

  // Tiny solitary figure seated peacefully beside pulsing amber queue/chat dot
  drawTinySittingFigure(buf, 26, 31, C.pastelInk, C.mintSoft);
  const pulse = 0.55 + 0.45 * Math.sin(t * 2.6);
  setPx(buf, 29, 26, C.amber, pulse);
  setPx(buf, 30, 26, C.amberWarm, pulse * 0.75);
}

const RENDERERS = {
  "midnight-horizon": renderMidnightHorizon,
  "quiet-sky-birds": renderQuietSkyBirds,
  "station-rain": renderStationRain,
  "sea-train": renderSeaTrain,
  "blue-stairs": renderBlueStairs,
  "lighthouse-signal": renderLighthouseSignal,
  "window-2am": renderWindow2Am,
  "paper-boat": renderPaperBoat,
  "rooftop-twilight": renderRooftopTwilight,
  "proj-blinkdx": renderProjBlinkDx,
  "proj-bird-ai": renderProjBirdAI,
  "proj-tedx": renderProjTedx,
  "proj-ioss": renderProjIoss,
  "proj-openhouse": renderProjOpenhouse,
  "proj-kliniek": renderProjKliniek,
};

export function renderSceneGrid(sceneId, timeSeconds = 0, outBuffer = null) {
  const buf = outBuffer || new Uint8ClampedArray(GRID_W * GRID_H * 4);
  const fn = RENDERERS[sceneId] || renderMidnightHorizon;
  fn(buf, timeSeconds);
  return buf;
}
