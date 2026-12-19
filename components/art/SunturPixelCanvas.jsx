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
    const delay = new Float32Array(COUNT);
    const colors = new Uint8ClampedArray(COUNT * 4);
    for (let y = 0; y < GRID_H; y++) {
      for (let x = 0; x < GRID_W; x++) {
        const i = y * GRID_W + x;
        px[i] = x;
        py[i] = y;
      }
    }
    physicsRef.current = {
      px,
      py,
      vx,
      vy,
      delay,
      colors,
      initialized: false,
      settled: true,
      mode: "entrance",
      entranceTriggered: false,
      entranceElapsed: 0,
    };
  }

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

  // Trigger ambient particle swarm morph whenever `scene` changes (e.g. filter switch)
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
      const swirl = (hash(i + scene.length * 17) - 0.5) * 2.4;
      const radial = 1.0 + hash(i * 1.7) * 1.6;
      phys.vx[i] += (dx / dist) * radial - (dy / dist) * swirl;
      phys.vy[i] += (dy / dist) * radial + (dx / dist) * swirl;
    }
    phys.mode = "morph";
    phys.entranceTriggered = true;
    phys.settled = false;
    flashStatus("SWARM", 0);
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
    // Scatter every scene on initial mount so visitors can watch it assemble once visible
    if (!phys.initialized && !motionQuery.matches) {
      phys.initialized = true;
      phys.mode = "entrance";
      phys.settled = false;
      phys.entranceTriggered = false;
      phys.entranceElapsed = 0;
      for (let i = 0; i < COUNT; i++) {
        const gx = i % GRID_W;
        const gy = (i - gx) / GRID_W;
        const ang = hash(i * 3.1) * Math.PI * 2;
        const dist = 6 + hash(i * 7.7) * 18;
        phys.px[i] = gx + Math.cos(ang) * dist;
        phys.py[i] = gy + Math.sin(ang) * dist;
        phys.vx[i] = Math.cos(ang + 1.5) * 0.035;
        phys.vy[i] = Math.sin(ang + 1.5) * 0.035;
        phys.delay[i] = 0.55 + (gx / GRID_W) * 0.65 + hash(i * 5.3) * 0.35;
      }
      statusRef.current = "SWARM";
      setBadge("SWARM");
    }

    let width = 320;
    let height = 220;
    let visible = false;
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

      ctx.fillStyle = meta.bg;
      ctx.fillRect(0, 0, width, height);

      const dtFactor = Math.min(2, dt * 60 || 1);
      const isReduced = motionQuery.matches;
      let anyMoving = false;

      if (!isReduced && !phys.settled && phys.mode === "entrance" && phys.entranceTriggered) {
        phys.entranceElapsed += dt;
      }

      const isEntrance = phys.mode === "entrance";
      const springK = isEntrance ? 0.0055 : 0.0085;
      const damp = Math.pow(isEntrance ? 0.885 : 0.875, dtFactor);

      for (let i = 0; i < COUNT; i++) {
        const homeX = i % GRID_W;
        const homeY = (i - homeX) / GRID_W;

        if (isReduced || phys.settled) {
          phys.px[i] = homeX;
          phys.py[i] = homeY;
        } else if (isEntrance && !phys.entranceTriggered) {
          anyMoving = true;
        } else if (isEntrance && phys.entranceElapsed < phys.delay[i]) {
          phys.px[i] += phys.vx[i] * dtFactor;
          phys.py[i] += phys.vy[i] * dtFactor;
          anyMoving = true;
        } else {
          phys.vx[i] += (homeX - phys.px[i]) * springK * dtFactor;
          phys.vy[i] += (homeY - phys.py[i]) * springK * dtFactor;
          phys.vx[i] *= damp;
          phys.vy[i] *= damp;
          phys.px[i] += phys.vx[i] * dtFactor;
          phys.py[i] += phys.vy[i] * dtFactor;

          if (
            Math.abs(homeX - phys.px[i]) < 0.015 &&
            Math.abs(homeY - phys.py[i]) < 0.015 &&
            Math.abs(phys.vx[i]) < 0.015 &&
            Math.abs(phys.vy[i]) < 0.015
          ) {
            phys.px[i] = homeX;
            phys.py[i] = homeY;
            phys.vx[i] = 0;
            phys.vy[i] = 0;
          } else {
            anyMoving = true;
          }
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

      if (!isReduced && !phys.settled && !anyMoving && phys.entranceTriggered) {
        phys.settled = true;
        if (statusRef.current !== "LIVE") {
          statusRef.current = "LIVE";
          setBadge("LIVE");
        }
      }
    };

    const loop = (ts) => {
      const dt = Math.min(0.05, Math.max(0.004, (ts - lastTs) / 1000));
      lastTs = ts;
      if (visible && !motionQuery.matches) {
        draw(dt);
      }
      frameId = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          lastTs = performance.now();
          if (!phys.entranceTriggered && !motionQuery.matches) {
            phys.entranceTriggered = true;
            phys.entranceElapsed = 0;
          }
        }
      },
      { threshold: 0.12 }
    );
    const ro = new ResizeObserver(resize);
    const onMotion = () => {
      setReduced(motionQuery.matches);
      if (motionQuery.matches) {
        for (let i = 0; i < COUNT; i++) {
          const homeX = i % GRID_W;
          const homeY = (i - homeX) / GRID_W;
          phys.px[i] = homeX;
          phys.py[i] = homeY;
          phys.vx[i] = 0;
          phys.vy[i] = 0;
        }
        phys.settled = true;
        statusRef.current = "STATIC";
        setBadge("STATIC");
      } else {
        const nextBadge = phys.settled ? "LIVE" : "SWARM";
        statusRef.current = nextBadge;
        setBadge(nextBadge);
      }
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

  const meta = SCENE_META[scene] || SCENE_META["midnight-horizon"];

  return (
    <figure
      className={`sdev-plotter ${className}`.trim()}
      aria-label={`Animated pixel artwork ${fig}: ${meta.title}.`}
    >
      <figcaption className="sdev-plotter-bar">
        <span className="sdev-plotter-title">{meta.title}</span>
        <span className="sdev-plotter-fig">[ FIG. {fig} ]</span>
        <span
          className={`sdev-plotter-status ${
            badge === "SWARM" ? "sdev-plotter-status--boost" : ""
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
      >
        <canvas ref={canvasRef} className="sdev-plotter-canvas" />
      </div>
    </figure>
  );
}
