"use client";

import { useEffect, useRef } from "react";

export default function WireframeWordmark({ text = "PWTEAM.DEV" }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 1200;
    let height = 220;
    let strokeWire = "#5f7d97";
    let strokeHead = "#c0c7d1";
    let rafId = 0;

    const readTokens = () => {
      const styles = getComputedStyle(document.documentElement);
      const wire = styles.getPropertyValue("--color-wireframe").trim();
      const head = styles.getPropertyValue("--color-heading").trim();
      if (wire) strokeWire = wire;
      if (head) strokeHead = head;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh - rect.top) / (vh + rect.height * 0.4);
      const progress = motionQuery.matches
        ? 0.72
        : Math.min(1, Math.max(0.15, raw));

      const layers = 9;
      const spread = (height * 0.34) * progress;
      const maxFont = Math.min(height * 0.62, (width * 0.94) / (text.length * 0.68));
      const fontSize = Math.max(30, maxFont);

      ctx.font = `300 ${fontSize}px Geist, "Helvetica Neue", Arial, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";

      const baseCy = height * 0.54;

      for (let i = layers - 1; i >= 0; i--) {
        const t = i / (layers - 1);
        const y = baseCy + (t - 0.5) * spread;
        ctx.strokeStyle = i === 0 ? strokeHead : strokeWire;
        ctx.lineWidth = i === 0 ? 1.3 : 0.8;
        ctx.globalAlpha = i === 0 ? 0.92 : 0.18 + (1 - t) * 0.42;
        ctx.strokeText(text, width / 2, y);
      }
      ctx.globalAlpha = 1;
    };

    const scheduleDraw = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(draw);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(280, rect.width);
      height = Math.max(100, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readTokens();
      draw();
    };

    const ro = new ResizeObserver(resize);
    const mo = new MutationObserver(() => {
      readTokens();
      scheduleDraw();
    });

    ro.observe(canvas);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    window.addEventListener("scroll", scheduleDraw, { passive: true });
    motionQuery.addEventListener("change", scheduleDraw);

    resize();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", scheduleDraw);
      motionQuery.removeEventListener("change", scheduleDraw);
    };
  }, [text]);

  return (
    <div ref={wrapRef} className="sdev-wordmark-stage" aria-hidden="true">
      <canvas ref={canvasRef} className="sdev-wordmark-canvas" />
    </div>
  );
}
