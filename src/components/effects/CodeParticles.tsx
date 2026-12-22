"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface Particle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  wanderAngle: number;
  wanderSpeed: number;
  size: number;
  noiseOffset: number;
  stiffness: number;
  damping: number;
}

export default function CodeParticles({
  anchorRef,
}: {
  anchorRef: React.RefObject<HTMLDivElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const anchor = anchorRef.current;
    if (!canvas || !anchor) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let isScattered = false;
    let animId: number | null = null;
    let isRunning = false;
    let dpr = 1;
    let width = 0;
    let height = 0;
    let touchTimer: NodeJS.Timeout | null = null;
    let isHeroInView = typeof window !== "undefined" ? window.scrollY < window.innerHeight : true;

    // Line segments of "</>" in normalized coords
    // 1: (110, 45) -> (40, 120)
    // 2: (40, 120) -> (110, 195)
    // 3: (250, 35) -> (190, 205)
    // 4: (330, 45) -> (400, 120)
    // 5: (400, 120) -> (330, 195)
    let currentScale = 1;
    let currentCenterX = 0;
    let currentCenterY = 0;

    const distToSegmentSq = (
      px: number,
      py: number,
      x1: number,
      y1: number,
      x2: number,
      y2: number,
    ) => {
      const l2 = (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1);
      if (l2 === 0) return (px - x1) * (px - x1) + (py - y1) * (py - y1);
      let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
      t = Math.max(0, Math.min(1, t));
      const projX = x1 + t * (x2 - x1);
      const projY = y1 + t * (y2 - y1);
      return (px - projX) * (px - projX) + (py - projY) * (py - projY);
    };

    const isCursorNearStroke = (cursorX: number, cursorY: number): boolean => {
      if (currentScale <= 0) return false;
      // Convert cursor to shape offscreen coordinate space
      const sx = (cursorX - currentCenterX) / currentScale + 220;
      const sy = (cursorY - currentCenterY) / currentScale + 120;

      // Threshold: stroke width is 26px (half = 13px), plus tight 8px margin = 21px
      const thresholdSq = 21 * 21;

      const segments = [
        [110, 45, 40, 120],
        [40, 120, 110, 195],
        [250, 35, 190, 205],
        [330, 45, 400, 120],
        [400, 120, 330, 195],
      ];

      for (const [x1, y1, x2, y2] of segments) {
        if (distToSegmentSq(sx, sy, x1, y1, x2, y2) <= thresholdSq) {
          return true;
        }
      }
      return false;
    };

    // Generate exact raster vector points for "</>"
    const sampleShapePoints = (
      centerX: number,
      centerY: number,
      scale: number,
    ): { x: number; y: number }[] => {
      const offscreen = document.createElement("canvas");
      const sWidth = 440;
      const sHeight = 240;
      offscreen.width = sWidth;
      offscreen.height = sHeight;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return [];

      offCtx.fillStyle = "#000000";
      offCtx.strokeStyle = "#000000";
      offCtx.lineWidth = 26;
      offCtx.lineCap = "round";
      offCtx.lineJoin = "round";

      // 1. Draw '<' (left angle bracket)
      offCtx.beginPath();
      offCtx.moveTo(110, 45);
      offCtx.lineTo(40, 120);
      offCtx.lineTo(110, 195);
      offCtx.stroke();

      // 2. Draw '/' (slash)
      offCtx.beginPath();
      offCtx.moveTo(250, 35);
      offCtx.lineTo(190, 205);
      offCtx.stroke();

      // 3. Draw '>' (right angle bracket)
      offCtx.beginPath();
      offCtx.moveTo(330, 45);
      offCtx.lineTo(400, 120);
      offCtx.lineTo(330, 195);
      offCtx.stroke();

      // Sample grid points with integer step 4 (dense & perfectly indexed)
      const imgData = offCtx.getImageData(0, 0, sWidth, sHeight);
      const data = imgData.data;
      const step = 7;
      const points: { x: number; y: number }[] = [];

      for (let y = 0; y < sHeight; y += step) {
        for (let x = 0; x < sWidth; x += step) {
          const alpha = data[(y * sWidth + x) * 4 + 3];
          if (alpha > 128) {
            points.push({
              x: centerX + (x - sWidth / 2) * scale,
              y: centerY + (y - sHeight / 2) * scale,
            });
          }
        }
      }
      return points;
    };

    const buildParticles = () => {
      if (touchTimer) clearTimeout(touchTimer);
      isScattered = false;

      const cRect = canvas.getBoundingClientRect();
      const aRect = anchor.getBoundingClientRect();
      if (aRect.width === 0 || aRect.height === 0) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = cRect.width;
      height = cRect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Anchor center relative to canvas top-left
      currentCenterX = aRect.left - cRect.left + aRect.width / 2;
      currentCenterY = aRect.top - cRect.top + aRect.height / 2;

      // Scale maps ink bounding box (386px) flush to container width
      currentScale = Math.min(aRect.width / 386, 1.3);

      const points = sampleShapePoints(currentCenterX, currentCenterY, currentScale);

      particles = points.map((p, i) => {
        const rand = (Math.sin(i * 997) + 1) / 2;
        return {
          homeX: p.x,
          homeY: p.y,
          x: p.x,
          y: p.y,
          vx: 0,
          vy: 0,
          wanderAngle: rand * Math.PI * 2,
          wanderSpeed: 2.5 + rand * 3.5,
          size: 4.8 + rand * 1.4,
          noiseOffset: i * 0.45,
          stiffness: 0.05 + rand * 0.025,
          damping: 0.76 + rand * 0.08,
        };
      });

      startLoop();
    };

    const triggerScatter = () => {
      if (isScattered) return;
      isScattered = true;
      for (const p of particles) {
        const angle = Math.random() * Math.PI * 2;
        const burstSpeed = 10 + Math.random() * 22;
        p.vx = Math.cos(angle) * burstSpeed;
        p.vy = Math.sin(angle) * burstSpeed;
        p.wanderAngle = angle;
      }
      startLoop();
    };

    const triggerRecall = () => {
      if (!isScattered) return;
      isScattered = false;
      startLoop();
    };

    let stepCount = 0;

    const render = () => {
      if (!isHeroInView) {
        isRunning = false;
        animId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#FAFAFA";

      let moving = false;
      stepCount += 0.025;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (isScattered) {
          // Wander freely across the entire Hero screen
          p.x += p.vx;
          p.y += p.vy;

          p.vx *= 0.96;
          p.vy *= 0.96;

          p.wanderAngle += Math.sin(stepCount + p.noiseOffset) * 0.1;
          p.x += Math.cos(p.wanderAngle) * p.wanderSpeed;
          p.y += Math.sin(p.wanderAngle) * p.wanderSpeed;

          // Soft bounce off canvas margins
          const margin = 20;
          if (p.x < margin) {
            p.x = margin;
            p.vx = Math.abs(p.vx) + 2;
            p.wanderAngle = Math.PI - p.wanderAngle;
          } else if (p.x > width - margin) {
            p.x = width - margin;
            p.vx = -Math.abs(p.vx) - 2;
            p.wanderAngle = Math.PI - p.wanderAngle;
          }

          if (p.y < margin) {
            p.y = margin;
            p.vy = Math.abs(p.vy) + 2;
            p.wanderAngle = -p.wanderAngle;
          } else if (p.y > height - margin) {
            p.y = height - margin;
            p.vy = -Math.abs(p.vy) - 2;
            p.wanderAngle = -p.wanderAngle;
          }

          moving = true;
        } else {
          // Magnetic spring return towards home position
          const dx = p.homeX - p.x;
          const dy = p.homeY - p.y;

          const ax = dx * p.stiffness;
          const ay = dy * p.stiffness;

          p.vx = (p.vx + ax) * p.damping;
          p.vy = (p.vy + ay) * p.damping;
          p.x += p.vx;
          p.y += p.vy;
        }

        // Living electric jitter at draw-time: smooth settle factor without pop
        let drawX = p.x;
        let drawY = p.y;

        if (!isScattered) {
          const dx = p.homeX - p.x;
          const dy = p.homeY - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const settle = Math.max(0, 1 - dist / 14);

          if (settle > 0) {
            // High-frequency energetic micro-quiver (~2.8Hz)
            const jitterX = Math.sin(stepCount * 8.0 + p.noiseOffset * 4.3) * 2.2;
            const jitterY = Math.cos(stepCount * 8.8 + p.noiseOffset * 3.8) * 2.2;
            drawX += jitterX * settle;
            drawY += jitterY * settle;
          }
        }

        // Sub-pixel rendering for fluid vibration
        ctx.fillRect(drawX, drawY, p.size, p.size);
      }

      // Loop continues while Hero is in view so the subtle electric jitter stays alive
      if (!prefersReducedMotion && isHeroInView) {
        animId = requestAnimationFrame(render);
      } else {
        isRunning = false;
        animId = null;
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#FAFAFA";
      for (const p of particles) {
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame();
        return;
      }
      if (!isRunning && isHeroInView) {
        isRunning = true;
        animId = requestAnimationFrame(render);
      }
    };

    // Pause physics loop when scrolled past Hero
    const handleScroll = () => {
      const inView = window.scrollY < window.innerHeight;
      if (inView !== isHeroInView) {
        isHeroInView = inView;
        if (isHeroInView && (isScattered || !isRunning)) {
          startLoop();
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Precise pointer movement on anchor: only scatter & show pointer cursor if directly near the strokes!
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        const cRect = canvas.getBoundingClientRect();
        const cursorX = e.clientX - cRect.left;
        const cursorY = e.clientY - cRect.top;
        const isNear = isCursorNearStroke(cursorX, cursorY);

        anchor.style.cursor = isNear ? "pointer" : "default";

        if (isNear) {
          triggerScatter();
        } else if (isScattered) {
          triggerRecall();
        }
      }
    };

    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        anchor.style.cursor = "default";
        triggerRecall();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const cRect = canvas.getBoundingClientRect();
      const cursorX = e.clientX - cRect.left;
      const cursorY = e.clientY - cRect.top;

      if (isCursorNearStroke(cursorX, cursorY)) {
        triggerScatter();
        if (touchTimer) clearTimeout(touchTimer);
        touchTimer = setTimeout(() => {
          triggerRecall();
        }, 2500);
      }
    };

    anchor.addEventListener("pointermove", onPointerMove);
    anchor.addEventListener("pointerleave", onPointerLeave);
    anchor.addEventListener("pointerdown", onPointerDown);

    // Resize observer
    const ro = new ResizeObserver(() => {
      buildParticles();
    });
    ro.observe(canvas);
    ro.observe(anchor);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      if (touchTimer) clearTimeout(touchTimer);
      anchor.removeEventListener("pointermove", onPointerMove);
      anchor.removeEventListener("pointerleave", onPointerLeave);
      anchor.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", handleScroll);
      ro.disconnect();
    };
  }, [anchorRef, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute -top-12 md:-top-14 bottom-0 left-1/2 w-screen -translate-x-1/2 z-[2] hidden lg:block"
    />
  );
}
