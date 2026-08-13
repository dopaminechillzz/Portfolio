"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface SparkleParticle {
  id: string;
  x: number;
  y: number;
  size: number;
  color: string;
}

const SparkleIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={cn("w-3.5 h-3.5 text-white pointer-events-none fill-current absolute z-20 pointer-events-none animate-twinkle opacity-0", className)}
    style={style}
  >
    <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
  </svg>
);

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Hobbies", href: "#hobbies" },
  { name: "Blog", href: "#blog" },
  { name: "Ideas", href: "#ideas" },
  { name: "Contact", href: "#contact" },
];

export default function GlassNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSegment, setActiveSegment] = useState("Home");
  const [sparkles, setSparkles] = useState<SparkleParticle[]>([]);
  const lastSparkleTime = useRef<number>(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setReduceMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const now = Date.now();
    if (now - lastSparkleTime.current < 60) return;
    lastSparkleTime.current = now;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const colors = ["#FFFFFF", "var(--color-accent-blue)", "var(--color-accent-purple)"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 8 + 6;

    const newSparkle: SparkleParticle = {
      id: `${now}-${Math.random()}`,
      x,
      y,
      size,
      color: randomColor,
    };

    setSparkles((prev) => [...prev.slice(-12), newSparkle]);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300",
        scrolled ? "w-[90%] md:w-[70%] lg:w-[50%]" : "w-[95%] md:w-[85%]"
      )}
      onMouseMove={handleMouseMove}
    >
      {/* Glittering Border Container */}
      <div className="glitter-border-wrap w-full h-full shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] relative overflow-hidden">

        {/* Static Twinkling Stars */}
        {!reduceMotion && (
          <>
            <SparkleIcon className="left-[12%] -top-1.5" style={{ animationDelay: "0.1s", animationDuration: "3s" }} />
            <SparkleIcon className="right-[22%] -bottom-1.5" style={{ animationDelay: "0.8s", animationDuration: "2.4s" }} />
            <SparkleIcon className="left-[55%] -top-1.5" style={{ animationDelay: "1.5s", animationDuration: "2.8s" }} />
            <SparkleIcon className="left-[35%] -bottom-1.5" style={{ animationDelay: "2.2s", animationDuration: "3.2s" }} />
          </>
        )}

        {/* Dynamic Interactive Sparkles */}
        {!reduceMotion && (
          <AnimatePresence>
            {sparkles.map((s) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, scale: 0, x: s.x, y: s.y }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1.3, 0],
                  y: s.y - 25, // Drift upward
                  rotate: [0, 180],
                }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: s.size,
                  height: s.size,
                  transform: "translate(-50%, -50%)",
                  color: s.color,
                  pointerEvents: "none",
                  zIndex: 20,
                }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                  <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
                </svg>
              </motion.div>
            ))}
          </AnimatePresence>
        )}

        <nav className="px-6 py-4 flex items-center justify-between mx-auto bg-black/90 backdrop-blur-lg rounded-2xl relative z-10 w-full h-full">
          {/* Logo */}
          <Link
            href="#home"
            className="text-white hover:bg-gradient-to-r hover:from-[var(--color-accent-blue)] hover:to-[var(--color-accent-purple)] hover:bg-clip-text hover:text-transparent transition-all duration-300 font-bold font-display text-xl tracking-tighter"
          >
            PRIYANSH.AI
          </Link>

          {/* Links */}
          <div className="hidden md:flex items-center space-x-1 relative">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setActiveSegment(link.name)}
                className="relative px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                {activeSegment === link.name && (
                  <motion.div
                    layoutId="active-nav-bg"
                    className="absolute inset-0 bg-white/10 rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            ))}
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-4">
            <Link
              href="#contact"
              className="hidden sm:block text-sm font-medium px-5 py-2 rounded-full bg-white text-black hover:bg-gray-200 transition-colors"
            >
              Let's Talk
            </Link>

            {/* Mobile Menu Toggle (Placeholder) */}
            <button className="block md:hidden text-white p-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            </button>
          </div>
        </nav>
      </div>
    </motion.header>
  );
}