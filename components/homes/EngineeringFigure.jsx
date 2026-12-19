"use client";

import { useEffect, useRef } from "react";

// An original parametric surface, projected into two dimensions.
export default function EngineeringFigure() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, frame = 0, last = 0, visible = true;
    const pointer = { x: 0, y: 0 };
    const move = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width - .5;
      pointer.y = (event.clientY - rect.top) / rect.height - .5;
    };
    const reset = () => { pointer.x = 0; pointer.y = 0; };
    const draw = (time) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      const dark = document.documentElement.classList.contains("dark");
      const angle = -.48 + (motion.matches ? 0 : Math.sin(time * .0002) * .22 + pointer.x * .4);
      const tilt = .67 + (motion.matches ? 0 : pointer.y * .3);
      const scale = Math.min(width, height) * .245;
      const project = (u, v) => {
        const radius = 1.07 + .27 * Math.cos(3 * u);
        let x = (radius + .42 * Math.cos(v)) * Math.cos(u);
        let y = (radius + .42 * Math.cos(v)) * Math.sin(u);
        let z = .42 * Math.sin(v) + .36 * Math.sin(2 * u);
        const rx = x * Math.cos(angle) - y * Math.sin(angle);
        const ry = x * Math.sin(angle) + y * Math.cos(angle);
        const yy = ry * Math.cos(tilt) - z * Math.sin(tilt);
        const depth = ry * Math.sin(tilt) + z * Math.cos(tilt);
        const perspective = 4.6 / (4.6 + depth);
        return [width / 2 + rx * scale * perspective, height / 2 + yy * scale * perspective];
      };
      ctx.lineWidth = .75;
      const trace = (fixed, around) => {
        ctx.beginPath();
        for (let i = 0; i <= 100; i++) {
          const t = i / 100 * Math.PI * 2;
          const [x, y] = around ? project(t, fixed) : project(fixed, t);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      };
      ctx.strokeStyle = dark ? "rgba(218,205,218,.45)" : "rgba(85,67,86,.42)";
      for (let i = 0; i < 26; i++) trace(i / 26 * Math.PI * 2, true);
      ctx.strokeStyle = dark ? "rgba(218,205,218,.34)" : "rgba(85,67,86,.30)";
      for (let i = 0; i < 44; i++) trace(i / 44 * Math.PI * 2, false);
    };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width; height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };
    const loop = (time) => {
      if (visible && !motion.matches && time - last > 40) { draw(time); last = time; }
      frame = requestAnimationFrame(loop);
    };
    const observer = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(canvas);
    intersection.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", reset);
    const themeObserver = new MutationObserver(() => draw(performance.now()));
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const motionChange = () => draw(performance.now());
    motion.addEventListener("change", motionChange);
    resize();
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection.disconnect();
      themeObserver.disconnect();
      motion.removeEventListener("change", motionChange);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div className="engineering-figure" aria-hidden="true">
      <div className="figure-cross top-left">+</div>
      <div className="figure-cross top-right">+</div>
      <canvas ref={canvasRef} />
      <div className="figure-cross bottom-left">+</div>
      <div className="figure-cross bottom-right">+</div>
      <span className="figure-caption">PARAMETRIC SURFACE</span>
    </div>
  );
}
