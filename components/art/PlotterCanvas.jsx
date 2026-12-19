"use client";

import { useEffect, useRef, useState } from "react";

// Precomputed 16x12 dot-matrix backdrop coordinates matching stripe.dev's plotter plate.
const DOTS = [];
for (let row = 0; row < 12; row++) {
  for (let col = 0; col < 16; col++) {
    DOTS.push({
      key: `${col}-${row}`,
      cx: 12 + col * (302 / 15),
      cy: 12 + row * (252 / 11),
    });
  }
}

export default function PlotterCanvas({
  preset = "kaleid",
  fig = "01",
  compact = false,
  className = "",
}) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({
    active: false,
    dragging: false,
    x: 0.5,
    y: 0.5,
    boost: 1,
    targetBoost: 1,
    offsetX: 0,
    offsetY: 0,
  });
  const [dragging, setDragging] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [cross, setCross] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(motionQuery.matches);

    let strokeColor = "#c0c7d1";
    let accentColor = "#75d1c4";
    let width = 320;
    let height = 240;
    let frameId = 0;
    let visible = true;
    let simTime = 0;
    let lastTs = performance.now();

    const readTokens = () => {
      const styles = getComputedStyle(document.documentElement);
      const stroke = styles.getPropertyValue("--color-art-stroke").trim();
      const accent = styles.getPropertyValue("--color-cta").trim();
      if (stroke) strokeColor = stroke;
      if (accent) accentColor = accent;
    };

    const drawKaleid = (t, boost, ox, oy) => {
      const cx = width * 0.5 + ox * 14;
      const cy = height * 0.5 + oy * 14;
      const minDim = Math.min(width, height);
      const baseR = minDim * 0.34;
      const count = 88;
      const symmetry = 6;

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 0.85;

      // Inner nested hexagon rings
      for (let ring = 1; ring <= 3; ring++) {
        const rr = minDim * (0.045 * ring);
        ctx.beginPath();
        for (let i = 0; i <= symmetry; i++) {
          const a = (i / symmetry) * Math.PI * 2 + t * 0.25 * (ring % 2 === 0 ? -1 : 1);
          const x = cx + Math.cos(a) * rr;
          const y = cy + Math.sin(a) * rr;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Kaleidoscopic radial rays
      for (let i = 0; i < count; i++) {
        const u = i / count;
        const a = u * Math.PI * 2 + t * 0.08;
        const petal = Math.cos(a * symmetry + Math.sin(t * 0.6) * 0.65 * Math.min(boost, 2.2));
        const rInner = baseR * (0.42 + 0.22 * petal);
        const rOuter = baseR * (0.86 + 0.24 * Math.sin(u * symmetry * Math.PI * 2 - t * 0.9));
        ctx.globalAlpha = 0.28 + 0.52 * Math.abs(petal);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * rInner, cy + Math.sin(a) * rInner);
        ctx.lineTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
        ctx.stroke();
      }

      // Broken orbital arcs
      ctx.globalAlpha = 0.4;
      for (let k = 0; k < symmetry; k++) {
        const start = (k / symmetry) * Math.PI * 2 + 0.25 + t * 0.1;
        ctx.beginPath();
        ctx.arc(cx, cy, baseR * 0.72, start, start + 0.55);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const drawRibbon = (t, boost, ox, oy) => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      const count = 64;
      const spanX = width * 0.74;
      const maxRy = height * 0.34;
      const maxRx = width * 0.08;

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 0.8;

      for (let i = 0; i < count; i++) {
        const u = i / (count - 1) - 0.5;
        const wave = Math.sin(u * 5.2 + t * 0.85 + ox * 2.4);
        const twist = u * 3.1 + t * 0.55 + oy * 2.0 * Math.min(boost, 2);
        const x = cx + u * spanX;
        const y = cy + wave * height * 0.14;
        const rx = Math.max(4, Math.abs(Math.cos(twist)) * maxRx + 6);
        const ry = Math.max(6, Math.abs(Math.sin(twist * 1.15)) * maxRy + 12);

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(wave * 0.55 + u * 0.45);
        ctx.globalAlpha = 0.22 + 0.55 * (1 - Math.abs(u) * 1.4);
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };

    const drawBeams = (t, boost, ox, oy) => {
      const cx = width * 0.5 + ox * 10;
      const cy = height * 0.5 + oy * 10;
      const minDim = Math.min(width, height);
      const count = 16;

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 0.9;

      for (let i = 0; i < count; i++) {
        const u = i / count;
        const angle = u * Math.PI + t * 0.22 + Math.sin(u * 6 + t * 0.45) * 0.35 * Math.min(boost, 2);
        const beamW = minDim * (0.72 + 0.18 * Math.sin(i * 1.4 + t * 0.7));
        const beamH = minDim * (0.045 + (i % 3) * 0.015);
        const shift = Math.sin(i * 2.1 + t * 0.5) * minDim * 0.08;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.globalAlpha = 0.24 + 0.56 * ((i % 4) / 3);
        ctx.strokeRect(-beamW / 2, shift - beamH / 2, beamW, beamH);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };

    const drawStarburst = (t, boost, ox, oy) => {
      const cx = width * 0.5 + ox * 12;
      const cy = height * 0.5 + oy * 12;
      const minDim = Math.min(width, height);
      const count = 96;
      const golden = 2.399963229728653;

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 0.75;

      for (let i = 0; i < count; i++) {
        const u = i / count;
        const theta = i * golden + t * 0.14;
        const breathe = 1 + 0.14 * Math.sin(u * 10 - t * 1.1) * Math.min(boost, 2);
        const r = minDim * (0.06 + u * 0.36) * breathe;
        const rw = minDim * (0.04 + u * 0.09);
        const rh = minDim * 0.014;

        ctx.save();
        ctx.translate(cx + Math.cos(theta) * r, cy + Math.sin(theta) * r);
        ctx.rotate(theta + Math.sin(t * 0.4 + u * 4) * 0.2);
        ctx.globalAlpha = 0.22 + 0.58 * u;
        ctx.strokeRect(-rw / 2, -rh / 2, rw, rh);
        ctx.restore();
      }

      // Tiny center anchor cross
      ctx.strokeStyle = accentColor;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.moveTo(cx - 6, cy);
      ctx.lineTo(cx + 6, cy);
      ctx.moveTo(cx, cy - 6);
      ctx.lineTo(cx, cy + 6);
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    const renderFrame = (dt) => {
      const p = pointerRef.current;
      p.boost += (p.targetBoost - p.boost) * Math.min(1, dt * 6);
      const ox = p.active ? p.x - 0.5 : 0;
      const oy = p.active ? p.y - 0.5 : 0;
      p.offsetX += (ox - p.offsetX) * Math.min(1, dt * 5);
      p.offsetY += (oy - p.offsetY) * Math.min(1, dt * 5);

      if (!motionQuery.matches) {
        simTime += dt * p.boost;
      }

      ctx.clearRect(0, 0, width, height);
      if (preset === "ribbon") drawRibbon(simTime, p.boost, p.offsetX, p.offsetY);
      else if (preset === "beams") drawBeams(simTime, p.boost, p.offsetX, p.offsetY);
      else if (preset === "starburst") drawStarburst(simTime, p.boost, p.offsetX, p.offsetY);
      else drawKaleid(simTime, p.boost, p.offsetX, p.offsetY);
    };

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(120, rect.width);
      height = Math.max(90, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readTokens();
      renderFrame(0);
    };

    const loop = (ts) => {
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      if (visible && !motionQuery.matches) {
        renderFrame(dt);
      }
      frameId = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) lastTs = performance.now();
    });
    const ro = new ResizeObserver(resize);
    const mo = new MutationObserver(() => {
      readTokens();
      renderFrame(0);
    });
    const onMotion = () => {
      setReduced(motionQuery.matches);
      renderFrame(0);
    };

    io.observe(stage);
    ro.observe(stage);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    motionQuery.addEventListener("change", onMotion);

    resize();
    frameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frameId);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      motionQuery.removeEventListener("change", onMotion);
    };
  }, [preset]);

  const updatePointer = (event) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    pointerRef.current.active = true;
    pointerRef.current.x = x;
    pointerRef.current.y = y;
    setCross({ x: `${x * 100}%`, y: `${y * 100}%` });
  };

  const onPointerDown = (event) => {
    updatePointer(event);
    pointerRef.current.dragging = true;
    pointerRef.current.targetBoost = 4.2;
    setDragging(true);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onPointerUp = (event) => {
    pointerRef.current.dragging = false;
    pointerRef.current.targetBoost = 1;
    setDragging(false);
    event.currentTarget.releasePointerCapture?.(event.pointerId);
  };

  const onPointerLeave = () => {
    pointerRef.current.active = false;
    pointerRef.current.dragging = false;
    pointerRef.current.targetBoost = 1;
    setDragging(false);
    setCross(null);
  };

  return (
    <figure className={`sdev-plotter ${className}`.trim()} aria-label={`Generative plotter figure ${fig}`}>
      <figcaption className="sdev-plotter-bar">
        <span />
        <span className="sdev-plotter-fig">[ FIG. {fig} ]</span>
        <span className={`sdev-plotter-status ${dragging ? "sdev-plotter-status--boost" : ""}`}>
          <span className="sdev-plotter-dot" aria-hidden="true" />
          {dragging ? "10X" : reduced ? "STATIC" : "LIVE"}
        </span>
      </figcaption>
      <div
        ref={stageRef}
        className={`sdev-plotter-stage ${compact ? "sdev-plotter-stage--compact" : ""}`}
        onPointerMove={updatePointer}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerLeave}
      >
        <svg
          className="sdev-plotter-grid"
          viewBox="0 0 326 276"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {DOTS.map((dot) => (
            <circle key={dot.key} cx={dot.cx} cy={dot.cy} r="1" fill="currentColor" />
          ))}
        </svg>
        <canvas ref={canvasRef} className="sdev-plotter-canvas" />
        {cross && (
          <svg className="sdev-plotter-cross" aria-hidden="true">
            <line
              x1={cross.x}
              y1="0"
              x2={cross.x}
              y2="100%"
              stroke="var(--color-cta)"
              strokeWidth="0.6"
              strokeDasharray="3 4"
              opacity="0.45"
            />
            <line
              x1="0"
              y1={cross.y}
              x2="100%"
              y2={cross.y}
              stroke="var(--color-cta)"
              strokeWidth="0.6"
              strokeDasharray="3 4"
              opacity="0.45"
            />
          </svg>
        )}
      </div>
    </figure>
  );
}
