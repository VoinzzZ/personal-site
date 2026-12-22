"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useLanguage } from "@/i18n/LanguageProvider";

interface LetterParticle {
  char: string;
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  restY: number;
  restRot: number;
  colorType: "foreground" | "brand";
  stiffness: number;
  damping: number;
  size: number;
  alpha: number;
}

export default function FallingNameSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { language } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let disposed = false;
    let particles: LetterParticle[] = [];
    let isAssembled = false;
    let animId: number | null = null;
    let isRunning = false;
    let dpr = 1;
    let width = 0;
    let height = 0;
    let isVisible = false;
    let currentFontSize = 48;
    let currentSpriteSize = 12;

    const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const spriteAtlas: { [key: string]: HTMLCanvasElement } = {};

    const createSprites = (fontSize: number, isDark: boolean) => {
      const fgColor = isDark ? "#FAFAFA" : "#18181B";
      const brandColor = "#FD5903";

      for (const char of ALPHABET) {
        for (const type of ["foreground", "brand"] as const) {
          const sCanvas = document.createElement("canvas");
          const sSize = Math.round(fontSize * 1.5);
          sCanvas.width = Math.round(sSize * dpr);
          sCanvas.height = Math.round(sSize * dpr);
          const sCtx = sCanvas.getContext("2d");
          if (!sCtx) continue;

          sCtx.scale(dpr, dpr);
          sCtx.font = `800 ${fontSize}px "Barlow Condensed", sans-serif`;
          sCtx.textAlign = "center";
          sCtx.textBaseline = "middle";
          sCtx.fillStyle = type === "brand" ? brandColor : fgColor;
          sCtx.fillText(char, sSize / 2, sSize / 2);

          spriteAtlas[`${char}_${type}`] = sCanvas;
        }
      }
    };

    // Sample coordinates of 1 giant line "ANTONY KURNIAWAN" scaled dynamically via measureText
    const sampleTargetPoints = (
      w: number,
      h: number
    ): { points: { x: number; y: number }[]; fontSize: number } => {
      if (w <= 0 || h <= 0) return { points: [], fontSize: 32 };

      const offscreen = document.createElement("canvas");
      offscreen.width = w;
      offscreen.height = h;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return { points: [], fontSize: 32 };

      const text = "ANTONY KURNIAWAN";

      // Compute giant font size targeting ~96% of canvas width
      let testSize = Math.max(36, Math.round(w / 9.5));
      offCtx.font = `900 ${testSize}px "Barlow Condensed", sans-serif`;
      let textWidth = offCtx.measureText(text).width;

      if (textWidth > 0) {
        const targetWidth = w * 0.96;
        testSize = Math.round(testSize * (targetWidth / textWidth));
      }

      // Generous vertical ceiling up to 74% canvas height for massive poster presence
      testSize = Math.min(testSize, Math.round(h * 0.74));
      testSize = Math.max(testSize, 32);

      offCtx.font = `900 ${testSize}px "Barlow Condensed", sans-serif`;
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      offCtx.fillStyle = "#000000";
      offCtx.fillText(text, w / 2, h * 0.48);

      const imgData = offCtx.getImageData(0, 0, w, h);
      const data = imgData.data;

      // Sample grid of points
      const step = Math.max(4, Math.round(testSize / 17));
      const sampled: { x: number; y: number }[] = [];

      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const alpha = data[(y * w + x) * 4 + 3];
          if (alpha > 120) {
            sampled.push({ x, y });
          }
        }
      }

      return { points: sampled, fontSize: testSize };
    };

    const buildSimulation = () => {
      if (disposed) return;
      const rect = container.getBoundingClientRect();
      width = Math.round(rect.width);
      height = Math.round(rect.height);
      if (width <= 0 || height <= 0) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isDark = document.documentElement.classList.contains("dark");
      const { points, fontSize } = sampleTargetPoints(width, height);
      currentFontSize = fontSize;
      currentSpriteSize = Math.max(6, Math.round(fontSize / 16));
      createSprites(currentSpriteSize, isDark);

      // Floor heightmap for natural pile pile-up
      const floorY = height - 18;
      const colWidth = 20;
      const numCols = Math.ceil(width / colWidth);
      const colHeights = new Array(numCols).fill(0);

      particles = points.map((pt, i) => {
        const rand = (Math.sin(i * 7919) + 1) / 2;
        const char = ALPHABET[Math.floor(rand * ALPHABET.length)];
        const isBrand = Math.random() < 0.12;

        const colIdx = Math.max(0, Math.min(numCols - 1, Math.floor(pt.x / colWidth)));
        colHeights[colIdx] += 2.2 + rand * 1.5;
        const restY = floorY - Math.min(colHeights[colIdx], 45) + (Math.sin(i * 13) * 3);
        const restRot = (rand - 0.5) * 1.8;

        return {
          char,
          homeX: pt.x,
          homeY: pt.y,
          x: prefersReducedMotion || isAssembled ? pt.x : pt.x + (Math.sin(i * 37) * 8),
          y: prefersReducedMotion || isAssembled ? pt.y : restY,
          vx: 0,
          vy: 0,
          rot: prefersReducedMotion || isAssembled ? 0 : restRot,
          vRot: 0,
          restY,
          restRot,
          colorType: isBrand ? "brand" : "foreground",
          stiffness: 0.045 + rand * 0.025,
          damping: 0.78 + rand * 0.06,
          size: currentSpriteSize,
          alpha: 0.85 + rand * 0.15,
        };
      });

      drawFrame();
      if (!prefersReducedMotion && isVisible) {
        startLoop();
      }
    };

    const render = () => {
      if (!isVisible || disposed) {
        isRunning = false;
        animId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Draw subtle ghost outline of ANTONY KURNIAWAN
      const isDark = document.documentElement.classList.contains("dark");
      const ghostColor = isDark ? "rgba(250, 250, 250, 0.05)" : "rgba(24, 24, 27, 0.04)";

      ctx.font = `900 ${currentFontSize}px "Barlow Condensed", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = ghostColor;
      ctx.fillText("ANTONY KURNIAWAN", width / 2, height * 0.48);

      let moving = false;

      // 2. Physics step for each letter
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (isAssembled) {
          // Magnetic spring pull towards home position in "ANTONY KURNIAWAN"
          const dx = p.homeX - p.x;
          const dy = p.homeY - p.y;
          const ax = dx * p.stiffness;
          const ay = dy * p.stiffness;

          p.vx = (p.vx + ax) * p.damping;
          p.vy = (p.vy + ay) * p.damping;
          p.x += p.vx;
          p.y += p.vy;

          const dRot = 0 - p.rot;
          p.vRot = (p.vRot + dRot * 0.06) * 0.75;
          p.rot += p.vRot;

          if (
            Math.abs(dx) > 0.4 ||
            Math.abs(dy) > 0.4 ||
            Math.abs(p.vx) > 0.08 ||
            Math.abs(p.vy) > 0.08 ||
            Math.abs(p.rot) > 0.02
          ) {
            moving = true;
          } else {
            p.x = p.homeX;
            p.y = p.homeY;
            p.rot = 0;
            p.vx = 0;
            p.vy = 0;
          }
        } else {
          // Chaotic scattered gravity with air resistance and fluttering turbulence
          const gravity = 0.52;
          p.vy += gravity;
          p.vx *= 0.975;
          p.x += p.vx;
          p.y += p.vy;

          p.rot += p.vRot;
          p.vRot *= 0.97;

          // Gentle lateral flutter as letters tumble through the air
          p.vx += Math.sin(p.y * 0.08 + p.rot) * 0.15;

          // Floor collision & bounce with organic scatter distribution
          if (p.y >= p.restY) {
            p.y = p.restY;

            if (Math.abs(p.vy) > 1.1) {
              p.vy = -p.vy * 0.38; // bounce restitution
              p.vx += (Math.random() - 0.5) * 1.8; // scatter across floor on impact
              p.vRot = (Math.random() - 0.5) * 0.4;
              moving = true;
            } else {
              // Settled completely stationary on the floor (stops rAF loop & zero CPU)
              p.vy = 0;
              p.vx = 0;
              p.vRot = 0;
              p.rot = p.restRot;
            }
          } else {
            moving = true;
          }

          // Bounce off left/right canvas boundaries so letters stay inside the stage
          if (p.x < 16) {
            p.x = 16;
            p.vx = Math.abs(p.vx) * 0.6;
          } else if (p.x > width - 16) {
            p.x = width - 16;
            p.vx = -Math.abs(p.vx) * 0.6;
          }
        }

        // 3. Render sprite with transformation
        const sprite = spriteAtlas[`${p.char}_${p.colorType}`];
        if (sprite) {
          const sW = sprite.width / dpr;
          const sH = sprite.height / dpr;
          const cos = Math.cos(p.rot);
          const sin = Math.sin(p.rot);

          ctx.setTransform(
            cos * dpr,
            sin * dpr,
            -sin * dpr,
            cos * dpr,
            p.x * dpr,
            p.y * dpr
          );
          ctx.globalAlpha = p.alpha;
          ctx.drawImage(sprite, -sW / 2, -sH / 2, sW, sH);
        }
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1.0;

      if (moving && !prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      } else {
        isRunning = false;
        animId = null;
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");
      const ghostColor = isDark ? "rgba(250, 250, 250, 0.05)" : "rgba(24, 24, 27, 0.04)";

      ctx.font = `900 ${currentFontSize}px "Barlow Condensed", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = ghostColor;
      ctx.fillText("ANTONY KURNIAWAN", width / 2, height * 0.48);

      for (const p of particles) {
        const sprite = spriteAtlas[`${p.char}_${p.colorType}`];
        if (sprite) {
          const sW = sprite.width / dpr;
          const sH = sprite.height / dpr;
          const cos = Math.cos(p.rot);
          const sin = Math.sin(p.rot);

          ctx.setTransform(
            cos * dpr,
            sin * dpr,
            -sin * dpr,
            cos * dpr,
            p.x * dpr,
            p.y * dpr
          );
          ctx.globalAlpha = p.alpha;
          ctx.drawImage(sprite, -sW / 2, -sH / 2, sW, sH);
        }
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1.0;
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame();
        return;
      }
      if (!isRunning && isVisible && !disposed) {
        isRunning = true;
        animId = requestAnimationFrame(render);
      }
    };

    // Pointer events on container
    const handlePointerEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        isAssembled = true;
        setIsHovered(true);
        for (const p of particles) {
          p.vRot = (Math.random() - 0.5) * 0.4;
        }
        startLoop();
      }
    };

    const triggerScatterDrop = () => {
      isAssembled = false;
      setIsHovered(false);
      for (const p of particles) {
        // Chaotic explosion impulse: burst in random directions, pop up slightly and tumble wildly
        const angle = Math.PI * 0.5 + (Math.random() - 0.5) * 2.2; // mostly downward with wide horizontal spread
        const speed = 4 + Math.random() * 14;
        p.vx = Math.cos(angle) * speed;
        p.vy = Math.sin(angle) * speed - Math.random() * 3.5;
        p.vRot = (Math.random() - 0.5) * 0.75;
      }
      startLoop();
    };

    const handlePointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        triggerScatterDrop();
      }
    };

    let pointerDownPos = { x: 0, y: 0 };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        const dx = Math.abs(e.clientX - pointerDownPos.x);
        const dy = Math.abs(e.clientY - pointerDownPos.y);
        // If user was scrolling/swiping (moved > 12px), do not toggle assemble
        if (dx > 12 || dy > 12) return;

        if (isAssembled) {
          triggerScatterDrop();
        } else {
          isAssembled = true;
          setIsHovered(true);
          for (const p of particles) {
            p.vRot = (Math.random() - 0.5) * 0.4;
          }
          startLoop();
        }
      }
    };

    container.addEventListener("pointerenter", handlePointerEnter);
    container.addEventListener("pointerleave", handlePointerLeave);
    container.addEventListener("pointerdown", handlePointerDown);
    container.addEventListener("pointerup", handlePointerUp);

    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (!disposed) buildSimulation();
      });
    } else {
      buildSimulation();
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else if (animId) {
          cancelAnimationFrame(animId);
          isRunning = false;
          animId = null;
        }
      },
      { threshold: 0.1 }
    );
    io.observe(container);

    const ro = new ResizeObserver(() => {
      if (!disposed) buildSimulation();
    });
    ro.observe(container);

    // Watch for theme changes: only regenerate sprites and redraw, don't reset positions!
    const mo = new MutationObserver(() => {
      if (disposed) return;
      const isDark = document.documentElement.classList.contains("dark");
      createSprites(currentSpriteSize, isDark);
      drawFrame();
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      disposed = true;
      if (animId) cancelAnimationFrame(animId);
      container.removeEventListener("pointerenter", handlePointerEnter);
      container.removeEventListener("pointerleave", handlePointerLeave);
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("pointerup", handlePointerUp);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="falling-name"
      ref={containerRef}
      className="relative w-full h-[360px] sm:h-[440px] lg:h-[500px] overflow-hidden border-t border-border/40 select-none cursor-pointer group"
      aria-label="Interactive Falling Name Physics Section"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Floating Prompt Hint */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-max max-w-[calc(100%-2rem)] flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-full border border-border/60 bg-card/70 backdrop-blur-md text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-muted-foreground transition-all duration-300 pointer-events-none opacity-80 group-hover:opacity-100 group-hover:border-brand-strong/40">
        <span
          className={`h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full transition-colors shrink-0 ${
            isHovered ? "bg-brand-strong" : "bg-muted-foreground/60"
          }`}
          aria-hidden="true"
        />
        <span className="truncate">
          {isHovered
            ? language === "id"
              ? "Tersusun Magnetik"
              : "Magnetically Assembled"
            : language === "id"
              ? "Sentuh atau hover untuk menyusun"
              : "Tap or hover to assemble"}
        </span>
      </div>
    </section>
  );
}
