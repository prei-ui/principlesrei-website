"use client";
import { useEffect, useRef } from "react";

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  size: number;
  opacity: number;
  pulsePhase: number;
}

export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let w = 0, h = 0;
    let t = 0;
    const PARTICLE_COUNT = 70;
    const MAX_DIST = 160;
    const particles: Particle[] = [];
    let mouse = { x: -1000, y: -1000 };

    function resize() {
      w = canvas!.width = canvas!.offsetWidth;
      h = canvas!.height = canvas!.offsetHeight;
    }

    function init() {
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: Math.random() * 1.8 + 0.4,
          opacity: Math.random() * 0.5 + 0.3,
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }
    }

    function hexagonPath(cx: number, cy: number, r: number) {
      ctx!.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        i === 0 ? ctx!.moveTo(x, y) : ctx!.lineTo(x, y);
      }
      ctx!.closePath();
    }

    function draw() {
      t += 0.008;
      ctx!.clearRect(0, 0, w, h);

      // Draw subtle hexagonal grid in background (very faint)
      const HEX_SIZE = 80;
      const HEX_W = HEX_SIZE * Math.sqrt(3);
      const HEX_H = HEX_SIZE * 2;
      ctx!.strokeStyle = "rgba(91,153,180,0.035)";
      ctx!.lineWidth = 0.5;
      for (let row = -1; row < Math.ceil(h / (HEX_H * 0.75)) + 1; row++) {
        for (let col = -1; col < Math.ceil(w / HEX_W) + 1; col++) {
          const cx = col * HEX_W + (row % 2 === 0 ? 0 : HEX_W / 2);
          const cy = row * HEX_H * 0.75;
          hexagonPath(cx, cy, HEX_SIZE - 1);
          ctx!.stroke();
        }
      }

      // Update & bounce particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        // Mouse repel
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          p.x += (dx / dist) * 1.5;
          p.y += (dy / dist) * 1.5;
        }

        if (p.x < 0) { p.x = 0; p.vx *= -1; }
        if (p.x > w) { p.x = w; p.vx *= -1; }
        if (p.y < 0) { p.y = 0; p.vy *= -1; }
        if (p.y > h) { p.y = h; p.vy *= -1; }
      }

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < MAX_DIST) {
            const alpha = (1 - d / MAX_DIST) * 0.22;
            const gradient = ctx!.createLinearGradient(
              particles[i].x, particles[i].y,
              particles[j].x, particles[j].y
            );
            gradient.addColorStop(0, `rgba(91,153,180,${alpha})`);
            gradient.addColorStop(1, `rgba(91,153,180,${alpha * 0.3})`);
            ctx!.strokeStyle = gradient;
            ctx!.lineWidth = 0.6;
            ctx!.beginPath();
            ctx!.moveTo(particles[i].x, particles[i].y);
            ctx!.lineTo(particles[j].x, particles[j].y);
            ctx!.stroke();
          }
        }
      }

      // Draw particles (some as tiny hexagons, most as dots)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const pulse = 0.7 + 0.3 * Math.sin(t * 2 + p.pulsePhase);
        const finalOpacity = p.opacity * pulse;

        if (i % 7 === 0) {
          // Tiny hexagon particle
          ctx!.strokeStyle = `rgba(91,153,180,${finalOpacity * 0.9})`;
          ctx!.lineWidth = 0.8;
          hexagonPath(p.x, p.y, p.size * 3);
          ctx!.stroke();
        } else {
          // Dot with glow
          const grd = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
          grd.addColorStop(0, `rgba(91,153,180,${finalOpacity})`);
          grd.addColorStop(1, `rgba(91,153,180,0)`);
          ctx!.fillStyle = grd;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
          ctx!.fill();

          ctx!.fillStyle = `rgba(255,255,255,${finalOpacity * 0.8})`;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, p.size * 0.7, 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      // Animated floating hexagon (top right decorative)
      const bigHexX = w * 0.88;
      const bigHexY = h * 0.35;
      const bigHexR = 90 + 8 * Math.sin(t * 0.7);
      ctx!.strokeStyle = `rgba(91,153,180,${0.06 + 0.02 * Math.sin(t)})`;
      ctx!.lineWidth = 1;
      hexagonPath(bigHexX, bigHexY, bigHexR);
      ctx!.stroke();

      // Inner hexagon rotating
      ctx!.save();
      ctx!.translate(bigHexX, bigHexY);
      ctx!.rotate(t * 0.3);
      ctx!.strokeStyle = `rgba(91,153,180,${0.04 + 0.015 * Math.sin(t * 1.3)})`;
      hexagonPath(0, 0, bigHexR * 0.62);
      ctx!.stroke();
      ctx!.restore();

      raf = requestAnimationFrame(draw);
    }

    function onMouseMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    function onMouseLeave() {
      mouse = { x: -1000, y: -1000 };
    }

    resize();
    init();
    draw();

    const ro = new ResizeObserver(() => { resize(); init(); });
    ro.observe(canvas);
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
}
