import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: "blue" | "purple";
}

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animId = 0;
    let particles: Particle[] = [];
    const pointer = { x: -9999, y: -9999 };

    const initParticles = (width: number, height: number) => {
      const count = Math.min(58, Math.max(24, Math.floor((width * height) / 28000)));
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: 1.1 + Math.random() * 1.4,
        hue: idx % 2 === 0 ? "blue" : "purple",
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles(width, height);
    };

    const drawFrame = (animate: boolean) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (animate) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 0) {
            const push = (130 - dist) / 130;
            p.x += (dx / dist) * push * 0.65;
            p.y += (dy / dist) * push * 0.65;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle =
          p.hue === "blue" ? "rgba(56, 189, 248, 0.52)" : "rgba(168, 85, 247, 0.48)";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const lx = p.x - other.x;
          const ly = p.y - other.y;
          const d = Math.hypot(lx, ly);
          if (d < 135) {
            const alpha = (1 - d / 135) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle =
              p.hue === "blue"
                ? `rgba(56, 189, 248, ${alpha})`
                : `rgba(168, 85, 247, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      if (animate && !reducedMotion.matches) {
        animId = window.requestAnimationFrame(() => drawFrame(true));
      }
    };

    const handlePointerMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    drawFrame(!reducedMotion.matches);

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Ambient electric blue & cyber purple glows */}
      <div
        className="absolute -left-44 -top-44 h-[520px] w-[520px] rounded-full opacity-25 blur-[130px]"
        style={{ background: "radial-gradient(circle, rgba(56,189,248,0.55) 0%, transparent 70%)" }}
      />
      <div
        className="absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full opacity-20 blur-[140px]"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.55) 0%, transparent 70%)" }}
      />
      <div
        className="absolute -bottom-56 left-1/3 h-[500px] w-[500px] rounded-full opacity-20 blur-[140px]"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.45) 0%, transparent 70%)" }}
      />

      {/* Subtle futuristic coordinate grid */}
      <div className="cyber-grid-bg absolute inset-0 opacity-70" />

      {/* Interactive subtle particle constellation */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
