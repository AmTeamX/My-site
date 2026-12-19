"use client";

import { useEffect, useRef, useState } from "react";
import { GRID_H, GRID_W, SCENE_META, renderSceneGrid } from "./sunturScenes";

const COUNT = GRID_W * GRID_H;

function hash(n) {
  const s = Math.sin(n * 91.3458 + 12.9898) * 47453.5453;
  return s - Math.floor(s);
}

export default function SunturPixelCanvas({
  scene = "midnight-horizon",
  fig = "01",
  compact = false,
  className = "",
}) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(scene);
  const statusRef = useRef("LIVE");
  const modeTimerRef = useRef(null);

  const physicsRef = useRef(null);
  if (!physicsRef.current) {
    const px = new Float32Array(COUNT);
    const py = new Float32Array(COUNT);
    const vx = new Float32Array(COUNT);
    const vy = new Float32Array(COUNT);
    const colors = new Uint8ClampedArray(COUNT * 4);
    for (let y = 0; y < GRID_H; y++) {
      for (let x = 0; x < GRID_W; x++) {
        const i = y * GRID_W + x;
        px[i] = x;
        py[i] = y;
      }
    }
    physicsRef.current = { px, py, vx, vy, colors, initialized: false };
  }

  const pointerRef = useRef({
    active: false,
    dragging: false,
    gx: GRID_W / 2,
    gy: GRID_H / 2,
    lastGx: GRID_W / 2,
    lastGy: GRID_H / 2,
    downTime: 0,
    moved: 0,
  });

  const [badge, setBadge] = useState("LIVE");
  const [reduced, setReduced] = useState(false);

  const flashStatus = (label, durationMs = 1100) => {
    if (statusRef.current !== label) {
      statusRef.current = label;
      setBadge(label);
    }
    clearTimeout(modeTimerRef.current);
    if (durationMs > 0) {
      modeTimerRef.current = setTimeout(() => {
        statusRef.current = "LIVE";
        setBadge("LIVE");
      }, durationMs);
    }
  };

  // Trigger particle swarm morph whenever `scene` changes
  useEffect(() => {
    const prev = sceneRef.current;
    sceneRef.current = scene;
    const phys = physicsRef.current;
    if (!phys || prev === scene) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const cx = GRID_W / 2;
    const cy = GRID_H / 2;
    for (let i = 0; i < COUNT; i++) {
      const gx = i % GRID_W;
      const gy = (i - gx) / GRID_W;
      const dx = gx - cx;
      const dy = gy - cy;
      const dist = Math.hypot(dx, dy) + 0.5;
      const swirl = (hash(i + scene.length * 17) - 0.5) * 3.8;
      const radial = 1.6 + hash(i * 1.7) * 2.4;
      phys.vx[i] += (dx / dist) * radial - (dy / dist) * swirl;
      phys.vy[i] += (dy / dist) * radial + (dx / dist) * swirl;
    }
    flashStatus("SWARM", 1250);
  }, [scene]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(motionQuery.matches);
    if (motionQuery.matches) {
      setBadge("STATIC");
    }

    const phys = physicsRef.current;
    // Initial gentle swarm dispersion for scenes marked as swarm
    if (!phys.initialized && !motionQuery.matches) {
      phys.initialized = true;
      const meta = SCENE_META[sceneRef.current];
      if (meta?.motionMode === "swarm") {
        for (let i = 0; i < COUNT; i++) {
          const ang = hash(i * 3.1) * Math.PI * 2;
          const dist = 3 + hash(i * 7.7) * 14;
          phys.px[i] = (i % GRID_W) + Math.cos(ang) * dist;
          phys.py[i] = Math.floor(i / GRID_W) + Math.sin(ang) * dist;
        }
        flashStatus("SWARM", 1300);
      }
    }

    let width = 320;
    let height = 220;
    let visible = true;
    let frameId = 0;
    let simTime = 0;
    let lastTs = performance.now();

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(120, rect.width);
      height = Math.max(82, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };

    const draw = (dt) => {
      const currentScene = sceneRef.current;
      const meta = SCENE_META[currentScene] || SCENE_META["midnight-horizon"];

      if (!motionQuery.matches) {
        simTime += dt;
      }

      renderSceneGrid(currentScene, simTime, phys.colors);

      const cellW = width / GRID_W;
      const cellH = height / GRID_H;
      const dotW = Math.max(1, cellW * 0.86);
      const dotH = Math.max(1, cellH * 0.86);
      const padX = (cellW - dotW) * 0.5;
      const padY = (cellH - dotH) * 0.5;

      // Clear with scene's base canvas tone
      ctx.fillStyle = meta.bg;
      ctx.fillRect(0, 0, width, height);

      const p = pointerRef.current;
      const dtFactor = Math.min(2, dt * 60 || 1);
      const isReduced = motionQuery.matches;

      for (let i = 0; i < COUNT; i++) {
        const homeX = i % GRID_W;
        const homeY = (i - homeX) / GRID_W;

        if (isReduced) {
          phys.px[i] = homeX;
          phys.py[i] = homeY;
        } else {
          // Spring back toward home grid cell
          phys.vx[i] += (homeX - phys.px[i]) * 0.095 * dtFactor;
          phys.vy[i] += (homeY - phys.py[i]) * 0.095 * dtFactor;

          // Subtle wind scatter near pointer
          if (p.active) {
            const dx = phys.px[i] - p.gx;
            const dy = phys.py[i] - p.gy;
            const d2 = dx * dx + dy * dy;
            const radius = p.dragging ? 11.5 : 7.5;
            if (d2 < radius * radius) {
              const dist = Math.sqrt(d2) + 0.35;
              const falloff = 1 - dist / radius;
              const push = (p.dragging ? 2.1 : 0.72) * falloff * dtFactor;
              const windX = (p.gx - p.lastGx) * 0.25;
              const windY = (p.gy - p.lastGy) * 0.25;
              phys.vx[i] += (dx / dist) * push + windX * falloff;
              phys.vy[i] += (dy / dist) * push + windY * falloff;
            }
          }

          phys.vx[i] *= Math.pow(0.8, dtFactor);
          phys.vy[i] *= Math.pow(0.8, dtFactor);
          phys.px[i] += phys.vx[i] * dtFactor;
          phys.py[i] += phys.vy[i] * dtFactor;
        }

        const ci = i * 4;
        const r = phys.colors[ci];
        const g = phys.colors[ci + 1];
        const b = phys.colors[ci + 2];
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(
          phys.px[i] * cellW + padX,
          phys.py[i] * cellH + padY,
          dotW,
          dotH
        );
      }

      p.lastGx = p.gx;
      p.lastGy = p.gy;
    };

    const loop = (ts) => {
      const dt = Math.min(0.05, Math.max(0.004, (ts - lastTs) / 1000));
      lastTs = ts;
      if (visible && !motionQuery.matches) {
        draw(dt);
      }
      frameId = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) lastTs = performance.now();
    });
    const ro = new ResizeObserver(resize);
    const onMotion = () => {
      setReduced(motionQuery.matches);
      setBadge(motionQuery.matches ? "STATIC" : "LIVE");
      draw(0);
    };

    io.observe(stage);
    ro.observe(stage);
    motionQuery.addEventListener("change", onMotion);

    resize();
    frameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(modeTimerRef.current);
      io.disconnect();
      ro.disconnect();
      motionQuery.removeEventListener("change", onMotion);
    };
  }, []);

  const toGridCoords = (event) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return {
      gx: ((event.clientX - rect.left) / rect.width) * GRID_W,
      gy: ((event.clientY - rect.top) / rect.height) * GRID_H,
    };
  };

  const onPointerMove = (event) => {
    const coords = toGridCoords(event);
    if (!coords) return;
    const p = pointerRef.current;
    p.active = true;
    p.moved += Math.hypot(coords.gx - p.gx, coords.gy - p.gy);
    p.gx = coords.gx;
    p.gy = coords.gy;
  };

  const onPointerDown = (event) => {
    const coords = toGridCoords(event);
    if (!coords) return;
    const p = pointerRef.current;
    p.active = true;
    p.dragging = true;
    p.gx = coords.gx;
    p.gy = coords.gy;
    p.lastGx = coords.gx;
    p.lastGy = coords.gy;
    p.downTime = performance.now();
    p.moved = 0;
    if (!reduced) flashStatus("GUST", 0);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onPointerUp = (event) => {
    const p = pointerRef.current;
    const wasClick = performance.now() - p.downTime < 260 && p.moved < 5;
    p.dragging = false;
    event.currentTarget.releasePointerCapture?.(event.pointerId);

    if (wasClick && !reduced) {
      const phys = physicsRef.current;
      for (let i = 0; i < COUNT; i++) {
        const dx = phys.px[i] - p.gx;
        const dy = phys.py[i] - p.gy;
        const dist = Math.hypot(dx, dy) + 0.4;
        if (dist < 24) {
          const force = (1 - dist / 24) * 5.2 + hash(i) * 1.1;
          phys.vx[i] += (dx / dist) * force;
          phys.vy[i] += (dy / dist) * force;
        }
      }
      flashStatus("SWARM", 1100);
    } else if (!reduced) {
      flashStatus("LIVE", 0);
    }
  };

  const onPointerLeave = () => {
    const p = pointerRef.current;
    p.active = false;
    p.dragging = false;
    if (!reduced) flashStatus("LIVE", 0);
  };

  const meta = SCENE_META[scene] || SCENE_META["midnight-horizon"];

  return (
    <figure
      className={`sdev-plotter ${className}`.trim()}
      aria-label={`Interactive pixel artwork ${fig}: ${meta.title}. Move pointer for wind scatter or click to swarm.`}
    >
      <figcaption className="sdev-plotter-bar">
        <span className="sdev-plotter-title">{meta.title}</span>
        <span className="sdev-plotter-fig">[ FIG. {fig} ]</span>
        <span
          className={`sdev-plotter-status ${
            badge === "GUST" || badge === "SWARM" ? "sdev-plotter-status--boost" : ""
          }`}
        >
          <span className="sdev-plotter-dot" aria-hidden="true" />
          {reduced ? "STATIC" : badge}
        </span>
      </figcaption>
      <div
        ref={stageRef}
        className={`sdev-plotter-stage ${compact ? "sdev-plotter-stage--compact" : ""}`}
        style={{ background: meta.bg }}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerLeave}
      >
        <canvas ref={canvasRef} className="sdev-plotter-canvas" />
      </div>
    </figure>
  );
}
