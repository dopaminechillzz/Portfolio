"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  const enabledRef = useRef(false);
  const pointerRef = useRef(false);
  const hoveringRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const latestCoordsRef = useRef({ x: -100, y: -100 });

  // Use motion values for better performance than React state
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth out the movement with springs
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      const shouldEnable = !coarsePointerQuery.matches && !reducedMotionQuery.matches;
      enabledRef.current = shouldEnable;
      setEnabled(shouldEnable);

      if (!shouldEnable) {
        setIsHovering(false);
        setIsPointer(false);
      }
    };

    updateEnabled();

    coarsePointerQuery.addEventListener("change", updateEnabled);
    reducedMotionQuery.addEventListener("change", updateEnabled);

    return () => {
      coarsePointerQuery.removeEventListener("change", updateEnabled);
      reducedMotionQuery.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.style.cursor = "auto";
      return;
    }

    document.body.style.cursor = "none";

    const flushMousePosition = () => {
      rafIdRef.current = null;
      mouseX.set(latestCoordsRef.current.x);
      mouseY.set(latestCoordsRef.current.y);
    };

    const updateMousePosition = (e: MouseEvent) => {
      latestCoordsRef.current = { x: e.clientX, y: e.clientY };

      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(flushMousePosition);
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const pointerMatch = Boolean(target.closest("a, button, [role='button']"));
      const interactiveMatch = Boolean(target.closest("[data-cursor-interactive]"));

      if (pointerRef.current !== pointerMatch) {
        pointerRef.current = pointerMatch;
        setIsPointer(pointerMatch);
      }

      if (hoveringRef.current !== interactiveMatch) {
        hoveringRef.current = interactiveMatch;
        setIsHovering(interactiveMatch);
      }
    };

    window.addEventListener("mousemove", updateMousePosition, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);

      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }

      document.body.style.cursor = "auto";
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-[var(--color-accent-blue)] pointer-events-none z-[100] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovering ? 2.5 : isPointer ? 1.5 : 1,
          opacity: isHovering ? 0.8 : 1,
          backgroundColor: isHovering
            ? "rgba(0, 212, 255, 0.1)"
            : "transparent",
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-white pointer-events-none z-[100] mix-blend-difference"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovering || isPointer ? 0 : 1,
          opacity: isHovering || isPointer ? 0 : 1,
        }}
        transition={{ duration: 0.1 }}
      />
    </>
  );
}
