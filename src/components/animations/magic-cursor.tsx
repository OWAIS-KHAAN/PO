"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function MagicCursor() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const pointerX = useMotionValue(-60);
  const pointerY = useMotionValue(-60);
  const ringX = useSpring(pointerX, { damping: 22, stiffness: 220, mass: 0.55 });
  const ringY = useSpring(pointerY, { damping: 22, stiffness: 220, mass: 0.55 });
  const trailX = useSpring(pointerX, { damping: 28, stiffness: 92, mass: 1.05 });
  const trailY = useSpring(pointerY, { damping: 28, stiffness: 92, mass: 1.05 });
  const sparkX = useSpring(pointerX, { damping: 24, stiffness: 56, mass: 1.3 });
  const sparkY = useSpring(pointerY, { damping: 24, stiffness: 56, mass: 1.3 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      document.documentElement.classList.add("has-magic-cursor");
      setVisible(true);
    };
    const onHover = (event: PointerEvent) => {
      if (event.target instanceof Element) {
        setHovered(Boolean(event.target.closest("a, button, input, textarea, select, [role='button']")));
      }
    };
    const onLeave = () => {
      document.documentElement.classList.remove("has-magic-cursor");
      setVisible(false);
      setHovered(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onHover, { passive: true });
    window.addEventListener("blur", onLeave);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onHover);
      window.removeEventListener("blur", onLeave);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-magic-cursor");
    };
  }, [pointerX, pointerY]);

  return (
    <div className="magic-cursor-layer" aria-hidden="true">
      {!reduced && (
        <>
          <motion.span
            className="magic-cursor-trail magic-cursor-trail-back"
            style={{ x: sparkX, y: sparkY }}
            animate={{ opacity: visible ? 0.46 : 0, scale: visible ? 1 : 0.55 }}
            transition={{ duration: 0.28 }}
          />
          <motion.span
            className="magic-cursor-trail magic-cursor-trail-front"
            style={{ x: trailX, y: trailY }}
            animate={{ opacity: visible ? 0.7 : 0, scale: visible ? 1 : 0.55 }}
            transition={{ duration: 0.2 }}
          />
        </>
      )}
      <motion.span
        className={`magic-cursor${hovered ? " is-hovered" : ""}`}
        style={{ x: reduced ? pointerX : ringX, y: reduced ? pointerY : ringY }}
        animate={reduced
          ? { opacity: visible ? 1 : 0, scale: 1 }
          : { opacity: visible ? 1 : 0, scale: hovered ? 1.34 : 1 }}
        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 21 }}
      >
        <i className="magic-cursor-ring" />
        <i className="magic-cursor-core" />
        <i className="magic-cursor-glint">✦</i>
      </motion.span>
    </div>
  );
}
