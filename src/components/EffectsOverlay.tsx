"use client";

import { useEffect, useRef } from "react";

export type EffectType = "confetti" | "tomatoes" | null;

interface EffectsOverlayProps {
  effect: EffectType;
  headline: string;
  subline?: string;
  onDone: () => void;
}

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rot: number;
  vrot: number;
  alpha: number;
}

interface TomatoProjectile {
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  progress: number;
  delay: number;
  splatted: boolean;
  splatAge: number;
  size: number;
  droplets: { dx: number; dy: number; r: number; angle: number; speed: number }[];
}

const CONFETTI_COLORS = ["#FF5A36", "#FFB800", "#0EA5A0", "#7C3AED", "#FF4D8D", "#22C55E"];

export function EffectsOverlay({ effect, headline, subline, onDone }: EffectsOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    if (!effect) return;
    doneRef.current = false;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const autoTimer = window.setTimeout(() => {
      if (!doneRef.current) {
        doneRef.current = true;
        onDone();
      }
    }, effect === "confetti" ? 1900 : 2100);

    if (prefersReduced) {
      return () => window.clearTimeout(autoTimer);
    }

    const canvas = canvasRef.current;
    if (!canvas) return () => window.clearTimeout(autoTimer);
    const ctx = canvas.getContext("2d");
    if (!ctx) return () => window.clearTimeout(autoTimer);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    const startTime = performance.now();

    if (effect === "confetti") {
      const particles: ConfettiParticle[] = [];
      for (let i = 0; i < 95; i++) {
        const fromLeft = i % 2 === 0;
        const angle = fromLeft
          ? -Math.PI * (0.22 + Math.random() * 0.25)
          : -Math.PI * (0.53 + Math.random() * 0.25);
        const speed = 9 + Math.random() * 11;
        particles.push({
          x: fromLeft ? width * 0.12 : width * 0.88,
          y: height * 0.85,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3,
          w: 7 + Math.random() * 6,
          h: 10 + Math.random() * 8,
          color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.28,
          alpha: 1,
        });
      }

      const tick = () => {
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.32;
          p.vx *= 0.985;
          p.rot += p.vrot;
          if (p.y > height * 0.75) {
            p.alpha = Math.max(0, p.alpha - 0.025);
          }
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    } else if (effect === "tomatoes") {
      const tomatoes: TomatoProjectile[] = Array.from({ length: 6 }, (_, i) => {
        const fromLeft = i % 2 === 0;
        const targetX = width * (0.18 + ((i * 0.14 + Math.random() * 0.08) % 0.64));
        const targetY = height * (0.22 + Math.random() * 0.42);
        const droplets = Array.from({ length: 12 }, () => ({
          dx: 0,
          dy: 0,
          r: 3 + Math.random() * 6,
          angle: Math.random() * Math.PI * 2,
          speed: 2.5 + Math.random() * 5.5,
        }));
        return {
          startX: fromLeft ? -40 : width + 40,
          startY: height + 30,
          targetX,
          targetY,
          progress: 0,
          delay: i * 130,
          splatted: false,
          splatAge: 0,
          size: 28 + Math.random() * 14,
          droplets,
        };
      });

      const tick = (now: number) => {
        const elapsed = now - startTime;
        ctx.clearRect(0, 0, width, height);

        for (const t of tomatoes) {
          if (elapsed < t.delay) continue;
          if (!t.splatted) {
            t.progress = Math.min(1, (elapsed - t.delay) / 260);
            const ease = 1 - Math.pow(1 - t.progress, 2);
            const curX = t.startX + (t.targetX - t.startX) * ease;
            const arcLift = Math.sin(t.progress * Math.PI) * 90;
            const curY = t.startY + (t.targetY - t.startY) * ease - arcLift;
            const scale = 1.4 - t.progress * 0.4;

            // Draw flying tomato
            ctx.save();
            ctx.translate(curX, curY);
            ctx.scale(scale, scale);
            ctx.beginPath();
            ctx.arc(0, 0, t.size * 0.72, 0, Math.PI * 2);
            ctx.fillStyle = "#E63946";
            ctx.fill();
            // Highlight
            ctx.beginPath();
            ctx.arc(-t.size * 0.22, -t.size * 0.2, t.size * 0.16, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255,255,255,0.45)";
            ctx.fill();
            // Green stem
            ctx.fillStyle = "#22C55E";
            ctx.beginPath();
            ctx.ellipse(0, -t.size * 0.65, 9, 4, 0.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            if (t.progress >= 1) {
              t.splatted = true;
            }
          } else {
            t.splatAge += 1;
            const drip = Math.min(24, t.splatAge * 0.22);
            const alpha = Math.max(0.15, 1 - t.splatAge / 110);

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.translate(t.targetX, t.targetY + drip * 0.4);

            // Splat blob
            ctx.fillStyle = "#DC2626";
            ctx.beginPath();
            for (let k = 0; k < 10; k++) {
              const a = (k / 10) * Math.PI * 2;
              const rad = t.size * (0.95 + (k % 2 === 0 ? 0.35 : -0.15));
              const px = Math.cos(a) * rad;
              const py = Math.sin(a) * rad + (Math.sin(a) > 0.3 ? drip * 0.6 : 0);
              if (k === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();

            // Seeds
            ctx.fillStyle = "#FDE047";
            for (let s = 0; s < 4; s++) {
              ctx.beginPath();
              ctx.ellipse(
                Math.cos(s * 1.6) * t.size * 0.35,
                Math.sin(s * 1.6) * t.size * 0.35,
                3.5,
                2,
                s,
                0,
                Math.PI * 2
              );
              ctx.fill();
            }

            // Flying droplets
            ctx.fillStyle = "#EF4444";
            for (const d of t.droplets) {
              d.dx += Math.cos(d.angle) * d.speed;
              d.dy += Math.sin(d.angle) * d.speed + 0.18;
              d.speed *= 0.92;
              ctx.beginPath();
              ctx.arc(d.dx, d.dy, d.r * Math.max(0.4, alpha), 0, Math.PI * 2);
              ctx.fill();
            }

            ctx.restore();
          }
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      window.clearTimeout(autoTimer);
      cancelAnimationFrame(rafId);
    };
  }, [effect, onDone]);

  if (!effect) return null;

  const isConfetti = effect === "confetti";

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Tap to skip celebration"
      onClick={() => {
        if (!doneRef.current) {
          doneRef.current = true;
          onDone();
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (!doneRef.current) {
            doneRef.current = true;
            onDone();
          }
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center cursor-pointer"
    >
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0" />
      <div
        className={`animate-pop-in relative z-10 mx-4 max-w-sm rounded-3xl border-4 px-7 py-5 text-center shadow-2xl ${
          isConfetti
            ? "border-[#FFB800] bg-white text-[#1C1528]"
            : "border-[#E63946] bg-[#FFF1F2] text-[#881337]"
        }`}
      >
        <div className="text-4xl mb-1" aria-hidden="true">
          {isConfetti ? "🎉" : "🍅"}
        </div>
        <h2 className="font-display text-2xl font-bold tracking-tight">{headline}</h2>
        {subline && <p className="mt-1 text-sm font-medium opacity-80">{subline}</p>}
        <p className="mt-3 text-xs font-semibold uppercase tracking-wider opacity-55">
          Tap anywhere to continue
        </p>
      </div>
    </div>
  );
}
