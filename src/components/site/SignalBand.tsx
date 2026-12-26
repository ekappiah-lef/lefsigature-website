"use client";

import { useEffect, useRef } from "react";
import styles from "./site.module.css";

const COLOURS = ["#55a7dd", "#ffffff", "#3f7fd0"];

/** Repeatable pseudo-random bit for a given line and position. */
function bit(n: number, line: number) {
  const v = Math.sin(n * 127.1 + line * 311.7) * 43758.5453;
  return v - Math.floor(v) > 0.5 ? 1 : -1;
}

const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

/** Three-phase mains power on the left turning into digital signals on the right. */
export function SignalBand() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let width = 0;
    let height = 0;

    const draw = (now: number) => {
      const shift = (now / 1000) * 46;
      const wave = Math.max(260, width * 0.26);
      const cell = Math.max(30, width * 0.028);
      ctx.clearRect(0, 0, width, height);

      COLOURS.forEach((colour, line) => {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 2) {
          const mix = smooth((x / width - 0.34) / 0.2);
          // The bits only grow once the wave has settled into its lane.
          const bits = smooth((x / width - 0.48) / 0.12);
          const sine =
            Math.sin(((x - shift) / wave) * Math.PI * 2 + (line * Math.PI * 2) / 3) * height * 0.36;

          // Step between bits quickly, but not instantly, so edges look drawn.
          const pos = (x - shift) / cell;
          const n = Math.floor(pos);
          const edge = smooth((pos - n) / 0.12);
          const level = bit(n - 1, line) * (1 - edge) + bit(n, line) * edge;
          const lane = (line - 1) * height * 0.3 + level * bits * height * 0.09;

          const y = height / 2 + sine * (1 - mix) + lane * mix;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = colour;
        ctx.lineWidth = 2;
        ctx.lineJoin = "round";
        ctx.stroke();
      });
      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (still) draw(0);
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(draw);
    });
    visible.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visible.disconnect();
    };
  }, []);

  return (
    <section className={styles.signal}>
      <div className={`${styles.wrap} ${styles.signalText}`}>
        <h2>Pioneering Solutions for Global Challenges.</h2>
        <p>
          LEF Signature Limited is a multidisciplinary firm dedicated to bridging the gap between
          traditional engineering and modern technological innovation. Our expertise spans from
          high-voltage electrical installations to sophisticated software ecosystems.
        </p>
      </div>
      <canvas ref={canvasRef} className={styles.signalCanvas} aria-hidden />
    </section>
  );
}
