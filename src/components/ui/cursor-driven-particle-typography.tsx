"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor-driven particle typography.
 *
 * Adapted from Componentry's "Cursor Driven Particle Typography":
 * https://componentry.dev/docs/components/cursor-driven-particle-typography
 *
 * Changes for this site:
 * - Text is scaled to fit its container instead of being capped at 15% width.
 * - The animation pauses when off-screen and respects reduced-motion settings.
 * - Pointer events are used so touch scrolling is never blocked.
 * - Fonts, theme variables and resize handling are resolved cleanly.
 *
 * The wrapper is aria-hidden because it is a visual effect. Always provide an
 * accessible heading next to it.
 */

export interface CursorDrivenParticleTypographyProps {
  /** Additional CSS classes for the wrapper. Give the wrapper a height. */
  className?: string;
  /** The text to render */
  text: string;
  /** Font size in pixels (scaled down to fit the wrapper) */
  fontSize?: number;
  /** Font family, including CSS variables such as var(--font-manrope) */
  fontFamily?: string;
  /** Radius of each particle in pixels */
  particleSize?: number;
  /** Spacing between sampled pixels. Lower = more particles. */
  particleDensity?: number;
  /** How strongly the cursor pushes particles away */
  dispersionStrength?: number;
  /** Spring strength that pulls particles back to their origin */
  returnSpeed?: number;
  /** Custom particle color. Defaults to the inherited text color. */
  color?: string;
}

class Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  dispersion: number;
  returnSpd: number;

  constructor(
    x: number,
    y: number,
    size: number,
    color: string,
    dispersion: number,
    returnSpd: number,
  ) {
    this.x = x;
    this.y = y;
    this.originX = x;
    this.originY = y;
    this.vx = (Math.random() - 0.5) * 1.6;
    this.vy = (Math.random() - 0.5) * 1.6;
    this.size = size;
    this.color = color;
    this.dispersion = dispersion;
    this.returnSpd = returnSpd;
  }

  update(mouseX: number, mouseY: number) {
    const dx = mouseX - this.x;
    const dy = mouseY - this.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const interactionRadius = 120;

    if (distance < interactionRadius && distance > 0 && mouseX !== -1000) {
      const force = (interactionRadius - distance) / interactionRadius;
      this.vx -= (dx / distance) * force * this.dispersion;
      this.vy -= (dy / distance) * force * this.dispersion;
    }

    // Spring back to the original letter shape.
    this.vx += (this.originX - this.x) * this.returnSpd;
    this.vy += (this.originY - this.y) * this.returnSpd;

    // Friction.
    this.vx *= 0.85;
    this.vy *= 0.85;

    const distToOrigin = Math.sqrt(
      (this.x - this.originX) ** 2 + (this.y - this.originY) ** 2,
    );
    if (distToOrigin < 1 && Math.random() > 0.95) {
      this.vx += (Math.random() - 0.5) * 0.2;
      this.vy += (Math.random() - 0.5) * 0.2;
    }

    this.x += this.vx;
    this.y += this.vy;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function resolveFontFamily(fontFamily: string) {
  const match = /^var\((--[^)]+)\)$/.exec(fontFamily.trim());

  if (!match) return fontFamily;

  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(match[1])
    .trim();

  return value || "sans-serif";
}

export function CursorDrivenParticleTypography({
  className,
  text,
  fontSize = 120,
  fontFamily = "Inter, sans-serif",
  particleSize = 1.5,
  particleDensity = 6,
  dispersionStrength = 15,
  returnSpeed = 0.08,
  color,
}: CursorDrivenParticleTypographyProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    let particles: Particle[] = [];
    let frameId = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    let mouseX = -1000;
    let mouseY = -1000;
    let cancelled = false;

    const stop = () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const particle of particles) {
        particle.update(mouseX, mouseY);
        particle.draw(ctx);
      }
    };

    const loop = () => {
      drawFrame();
      frameId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (frameId || reduceMotion || !visible || cancelled) return;
      frameId = requestAnimationFrame(loop);
    };

    const init = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      if (!width || !height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Reset the transform before clearing in CSS pixels.
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const textColor = color || getComputedStyle(container).color || "#000000";
      const family = resolveFontFamily(fontFamily);

      // Fit the word to the wrapper, both across and down.
      let fittedSize = fontSize;
      ctx.font = `800 ${fittedSize}px ${family}`;
      const measuredWidth = ctx.measureText(text).width;
      const maxWidth = width * 0.96;

      if (measuredWidth > maxWidth) {
        fittedSize *= maxWidth / measuredWidth;
      }
      fittedSize = Math.min(fittedSize, height * 0.82);

      ctx.font = `800 ${fittedSize}px ${family}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = textColor;
      ctx.fillText(text, width / 2, height / 2 + fittedSize * 0.02);

      const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const step = Math.max(2, Math.floor(particleDensity * dpr));
      const nextParticles: Particle[] = [];

      for (let y = 0; y < image.height; y += step) {
        for (let x = 0; x < image.width; x += step) {
          const alpha = image.data[(y * image.width + x) * 4 + 3] ?? 0;

          if (alpha > 128) {
            nextParticles.push(
              new Particle(
                x / dpr,
                y / dpr,
                particleSize,
                textColor,
                dispersionStrength,
                returnSpeed,
              ),
            );
          }
        }
      }

      particles = nextParticles;
      ctx.clearRect(0, 0, width, height);

      if (reduceMotion) {
        for (const particle of particles) {
          particle.x = particle.originX;
          particle.y = particle.originY;
          particle.draw(ctx);
        }
      } else {
        start();
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      mouseX = event.clientX - rect.left;
      mouseY = event.clientY - rect.top;
    };

    const onPointerLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    const onMotionChange = () => {
      reduceMotion = motionQuery.matches;
      stop();
      init();
    };

    const resizeObserver = new ResizeObserver(() => {
      stop();
      init();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) {
          start();
        } else {
          stop();
        }
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(container);

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    motionQuery.addEventListener("change", onMotionChange);

    // Draw with the fallback font first, then redraw once webfonts are ready.
    init();
    document.fonts?.ready.then(() => {
      if (!cancelled) {
        stop();
        init();
      }
    });

    return () => {
      cancelled = true;
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [
    text,
    fontSize,
    fontFamily,
    particleSize,
    particleDensity,
    dispersionStrength,
    returnSpeed,
    color,
  ]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`relative w-full select-none ${className ?? ""}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
