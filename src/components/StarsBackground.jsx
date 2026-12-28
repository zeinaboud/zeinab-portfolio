import { useEffect, useRef } from "react";

import { themeColor } from "./themeColor";

const STAR_COUNT = 1700;
const RADIUS = 1.2; // the viewer sits inside this sphere of stars, at z = 1
const STAR_SIZE = 0.0022;
const FOCAL = 0.65; // about a 75 degree field of view

// Evenly spread points inside a sphere
const createStars = (colors) =>
  Array.from({ length: STAR_COUNT }, (_, i) => {
    const r = RADIUS * Math.cbrt(Math.random());
    const cos = Math.random() * 2 - 1;
    const sin = Math.sqrt(1 - cos * cos);
    const angle = Math.random() * Math.PI * 2;
    return {
      x: r * sin * Math.cos(angle),
      y: r * sin * Math.sin(angle),
      z: r * cos,
      color: colors[i % colors.length],
    };
  });

// Slowly turning starfield that fills its positioned parent. Drawn on a plain
// 2D canvas, so it costs no 3D library and no extra WebGL context.
const StarsBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const stars = createStars([
      "#ffffff",
      "#ffffff",
      themeColor("soft"),
      themeColor("accent"),
    ]);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let time = 0;
    let last = 0;
    let frame = 0;
    let visible = false;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const sinX = Math.sin(-time / 10);
      const cosX = Math.cos(-time / 10);
      const sinY = Math.sin(-time / 15);
      const cosY = Math.cos(-time / 15);

      for (const star of stars) {
        const x = star.x * cosY + star.z * sinY;
        const z1 = star.z * cosY - star.x * sinY;
        const y = star.y * cosX - z1 * sinX;
        const depth = 1 - (star.y * sinX + z1 * cosX);
        if (depth < 0.1) continue; // behind the viewer, or too close

        const scale = (height * FOCAL) / depth;
        const px = width / 2 + x * scale;
        const py = height / 2 - y * scale;
        if (px < 0 || px > width || py < 0 || py > height) continue;

        // Stars smaller than a pixel are dimmed instead of shrunk further
        const size = Math.min((STAR_SIZE * 450) / depth, 3);
        ctx.globalAlpha = Math.min(size, 1) * 0.9;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(px, py, Math.max(size, 1) / 2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now) => {
      time += Math.min((now - last) / 1000, 0.1);
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (!visible) return;
      if (reducedMotion.matches) {
        draw();
      } else {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    reducedMotion.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 -z-10 size-full pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black_20%)]"
    />
  );
};

export default StarsBackground;
