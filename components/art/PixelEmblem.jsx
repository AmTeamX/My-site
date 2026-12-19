"use client";

import { useEffect, useRef } from "react";

// Compact 44x44 SUNTUR-inspired animated pixel lunar-phase emblem + DEV ring badge.
export default function PixelEmblem({ badge = "DEV", className = "" }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const hoverRef = useRef(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let amber = "#fec97d";
    let cta = "#75d1c4";
    let highlight = "#aae87b";
    let frameId = 0;
    let visible = true;
    let simTime = 0;
    let lastTs = performance.now();
    let size = 44;

    const readTokens = () => {
      const styles = getComputedStyle(document.documentElement);
      const a = styles.getPropertyValue("--color-amber").trim();
      const c = styles.getPropertyValue("--color-cta").trim();
      const h = styles.getPropertyValue("--color-highlight").trim();
      if (a) amber = a;
      if (c) cta = c;
      if (h) highlight = h;
    };

    const draw = (dt) => {
      if (!size) return;
      if (!motionQuery.matches) {
        simTime += dt * (hoverRef.current ? 2.2 : 1);
      }

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const outerR = size * 0.455;
      const innerR = outerR - 2.5;

      // Crisp outer ring
      ctx.strokeStyle = amber;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.stroke();

      // Exact integer-centered 13x13 grid (no clip slicing half-pixels)
      const grid = 13;
      const gridCenter = 6;
      const span = innerR * 2;
      const startX = cx - innerR;
      const startY = cy - innerR;
      const cell = span / grid;
      const dot = Math.max(1.4, cell * 0.72);
      const pad = (cell - dot) / 2;

      // 3D sphere terminator angle: full -> waning -> crescent -> waxing -> full (~11s)
      const theta = motionQuery.matches
        ? 2.25
        : simTime * ((Math.PI * 2) / 11);
      const sunX = Math.sin(theta);
      const sunZ = Math.cos(theta);
      const moonCx = 6;
      const moonCy = 5;
      const moonR = 3.25;

      for (let gy = 0; gy < grid; gy++) {
        for (let gx = 0; gx < grid; gx++) {
          // Keep only complete, unclipped square pixels inside the inner ring
          if (Math.hypot(gx - gridCenter, gy - gridCenter) > 5.35) continue;

          const px = startX + gx * cell + pad;
          const py = startY + gy * cell + pad;

          // Symmetrical spherical pixel moon with true terminator lighting
          const dx = gx - moonCx;
          const dy = gy - moonCy;
          const d2 = dx * dx + dy * dy;
          if (d2 <= moonR * moonR) {
            const nx = dx / moonR;
            const ny = dy / moonR;
            const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
            const lit = nx * sunX + nz * sunZ;

            if (lit > 0.05) {
              ctx.globalAlpha = 0.78 + 0.22 * Math.min(1, lit);
              ctx.fillStyle = hoverRef.current ? highlight : amber;
            } else if (lit > -0.14) {
              ctx.globalAlpha = 0.26;
              ctx.fillStyle = amber;
            } else {
              ctx.globalAlpha = 0.09;
              ctx.fillStyle = amber;
            }
            ctx.fillRect(px, py, dot, dot);
            continue;
          }

          // Calm pixel horizon shimmer on row 10
          if (gy === 10) {
            const shimmer = motionQuery.matches
              ? 0.36
              : 0.18 + 0.36 * Math.max(0, Math.sin(simTime * 2.2 + gx * 0.85));
            const lunarReflect = Math.abs(gx - moonCx) <= 2 ? 0.22 * Math.max(0, sunZ) : 0;
            ctx.globalAlpha = Math.min(0.88, shimmer + lunarReflect);
            ctx.fillStyle = amber;
            ctx.fillRect(px, py, dot, dot);
            continue;
          }

          // Single twinkling star in upper-left sky
          if (gx === 2 && gy === 3) {
            const tw = motionQuery.matches
              ? 0.9
              : 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(simTime * 3.1), 2);
            ctx.globalAlpha = tw;
            ctx.fillStyle = hoverRef.current ? highlight : cta;
            ctx.fillRect(px, py, dot, dot);
          }
        }
      }

      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      size = rect.width || 44;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readTokens();
      draw(0);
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
    const mo = new MutationObserver(() => {
      readTokens();
      draw(0);
    });
    const ro = new ResizeObserver(resize);
    const onMotion = () => draw(0);

    io.observe(wrap);
    ro.observe(canvas);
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
      mo.disconnect();
      ro.disconnect();
      motionQuery.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`sdev-globe-emblem ${className}`.trim()}
      onPointerEnter={() => {
        hoverRef.current = true;
      }}
      onPointerLeave={() => {
        hoverRef.current = false;
      }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="sdev-globe-canvas" />
      <svg className="sdev-dev-ring" viewBox="0 0 44 44" fill="none">
        <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="1" />
        <text
          x="22"
          y="25.5"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="var(--mono)"
          fontSize="10.5"
          fontWeight="500"
          letterSpacing="0.04em"
        >
          {badge}
        </text>
      </svg>
    </div>
  );
}
