import { useState, type ReactNode, type MouseEvent } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  accent?: "blue" | "purple" | "mixed";
  dashed?: boolean;
}

export function GlowCard({
  children,
  className = "",
  innerClassName = "",
  accent = "mixed",
  dashed = false,
}: GlowCardProps) {
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y, active: true });
  };

  const spotlightColor =
    accent === "blue"
      ? "rgba(56, 189, 248, 0.16)"
      : accent === "purple"
        ? "rgba(168, 85, 247, 0.16)"
        : "rgba(99, 102, 241, 0.16)";

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      data-cursor="interactive"
      className={`glass-card glass-card-hover relative overflow-hidden rounded-2xl ${
        dashed ? "border-dashed border-slate-400/25" : ""
      } ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}% ${coords.y}%, ${spotlightColor}, transparent 62%)`,
        }}
      />
      <div className={`relative z-10 h-full ${innerClassName}`}>{children}</div>
    </div>
  );
}
