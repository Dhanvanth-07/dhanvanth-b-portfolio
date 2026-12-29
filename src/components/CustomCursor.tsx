import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.body.classList.toggle("custom-cursor-active", active);
    };

    updateAvailability();
    finePointer.addEventListener("change", updateAvailability);
    reducedMotion.addEventListener("change", updateAvailability);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      finePointer.removeEventListener("change", updateAvailability);
      reducedMotion.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]')
      );
      setHovered(interactive);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[999]" aria-hidden="true">
      {/* Subtle trailing electric aura */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: pressed ? 0.85 : hovered ? 1.55 : 1,
          borderColor: hovered ? "rgba(168, 85, 247, 0.85)" : "rgba(56, 189, 248, 0.65)",
          backgroundColor: hovered ? "rgba(168, 85, 247, 0.08)" : "rgba(56, 189, 248, 0.03)",
        }}
        transition={{ duration: 0.16 }}
        className="fixed left-0 top-0 -ml-4 -mt-4 h-8 w-8 rounded-full border shadow-[0_0_20px_rgba(56,189,248,0.28)]"
      />
      {/* Precision center pointer dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{ scale: pressed ? 1.4 : hovered ? 0.75 : 1 }}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-gradient-to-tr from-electric-400 to-cyber-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]"
      />
    </div>
  );
}
