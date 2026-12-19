"use client";

import { useEffect, useRef } from "react";

export default function WireframeGlobe({ badge = "DEV", className = "" }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let color = "#fec97d";
    let frameId = 0;
    let visible = true;
    let size = 44;

    const readColor = () => {
      const value = getComputedStyle(document.documentElement)
        .getPropertyValue("--color-amber")
        .trim();
      if (value) color = value;
    };

    const draw = (time) => {
      if (!size) return;
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const r = size * 0.44;
      const phase = motionQuery.matches ? 0.35 : time * 0.00055;

      ctx.strokeStyle = color;
      ctx.lineWidth = 1;

      // Outer circle
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Latitude ellipses
      const latitudes = [-0.62, -0.28, 0, 0.28, 0.62];
      for (const lat of latitudes) {
        const y = cy + lat * r;
        const rx = Math.sqrt(Math.max(0, 1 - lat * lat)) * r;
        ctx.beginPath();
        ctx.ellipse(cx, y, rx, Math.max(0.5, rx * 0.2), 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Rotating meridians
      const meridians = 6;
      for (let i = 0; i < meridians; i++) {
        const angle = phase + (i * Math.PI) / meridians;
        const rx = Math.abs(Math.cos(angle)) * r;
        ctx.beginPath();
        ctx.ellipse(cx, cy, Math.max(0.6, rx), r, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      size = rect.width || 44;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readColor();
      draw(performance.now());
    };

    const loop = (time) => {
      if (visible && !motionQuery.matches) {
        draw(time);
      }
      frameId = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    const mo = new MutationObserver(() => {
      readColor();
      draw(performance.now());
    });
    const ro = new ResizeObserver(resize);

    io.observe(wrap);
    ro.observe(canvas);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    const onMotion = () => draw(performance.now());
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
