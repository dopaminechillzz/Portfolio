"use client";

import React, { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import { SceneElements } from "./SceneElements";

export interface PhysicsObject {
  id: number;
  type: "sphere" | "box";
  position: [number, number, number];
  color: string;
  size: number;
}

export default function PhysicsPlayground() {
  const [showCanvas, setShowCanvas] = useState(false);
  const [objects, setObjects] = useState<PhysicsObject[]>([]);
  const [spawnType, setSpawnType] = useState<"sphere" | "box" | "random">("random");
  const [gravity, setGravity] = useState<[number, number, number]>([0, -9.81, 0]);

  // Performance safeguards: check phone specs
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Avoid SSR hydration mismatch, delay canvas mount
    const timeoutId = setTimeout(() => setShowCanvas(true), 250);

    const checkMobile = () => {
      const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
      const smallScreen = window.innerWidth < 768;
      setIsMobile(coarsePointer || smallScreen);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const handleReset = () => {
    setObjects([]);
  };

  const toggleGravity = () => {
    setGravity((prev) => (prev[1] < 0 ? [0, 9.81, 0] : [0, -9.81, 0]));
  };

  // Called from SceneElements on background surface clicks
  const spawnObject = (point: { x: number; y: number }) => {
    const type =
      spawnType === "random"
        ? Math.random() > 0.5
          ? "sphere"
          : "box"
        : spawnType;

    const size = type === "sphere"
      ? 0.35 + Math.random() * 0.25  // Radius range: 0.35 - 0.6
      : 0.35 + Math.random() * 0.25; // Half-size range: 0.35 - 0.6

    const newObj: PhysicsObject = {
      id: Date.now() + Math.random(),
      type,
      position: [point.x, point.y, 0],
      color: Math.random() > 0.5 ? "#00D4FF" : "#8B5CF6", // blueAccent or purpleAccent
      size,
    };

    setObjects((prev) => {
      // Limit active items depending on device specifications
      const maxCount = isMobile ? 25 : 45;
      if (prev.length >= maxCount) {
        return [...prev.slice(1), newObj]; // Remove oldest shape
      }
      return [...prev, newObj];
    });
  };

  if (!showCanvas) {
    return (
      <div className="w-full h-[550px] flex items-center justify-center bg-[var(--color-background-primary)] rounded-[2rem] border border-white/10">
        <div className="w-8 h-8 border-2 border-[var(--color-accent-blue)] border-t-transparent rounded-full animate-spin opacity-50" />
      </div>
    );
  }

  return (
    <section id="playground" className="py-24 relative z-10 w-full bg-[var(--color-background-primary)]">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="heading-display text-4xl md:text-5xl mb-4">
            Interactive <span className="text-gradient-accent">Playground</span>
          </h2>
          <p className="text-[var(--color-text-secondary)] text-sm max-w-xl mx-auto leading-relaxed">
            A real-time 3D rigid-body simulation with gravity and collisions. Click / tap within the frame to spawn shapes; click-and-drag to throw them around.
          </p>
        </div>

        {/* Physics Environment Frame */}
        <div className="relative w-full h-[550px] rounded-[2rem] glass-card border border-white/10 overflow-hidden shadow-[0_12px_45px_rgba(0,0,0,0.5)]">
          <Canvas
            dpr={isMobile ? 1 : [1, 1.5]}
            camera={{ position: [0, 0, 10], fov: 50 }}
            gl={{ alpha: true, antialias: true }}
            className="w-full h-full block bg-transparent"
          >
            <ambientLight intensity={0.25} color="#222244" />
            <directionalLight position={[10, 10, 5]} intensity={1.3} color="#00D4FF" />
            <directionalLight position={[-10, -5, -2]} intensity={0.8} color="#8B5CF6" />
            <pointLight position={[0, 4, 3]} intensity={0.5} color="#FFFFFF" distance={15} />

            <Physics gravity={gravity}>
              <SceneElements
                objects={objects}
                spawnObject={spawnObject}
                isMobile={isMobile}
              />
            </Physics>
          </Canvas>

          {/* HTML Overlay Panel (Controls) */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 px-5 py-3 rounded-full glass border border-white/10 backdrop-blur-md z-20 max-w-[90vw] overflow-x-auto scrollbar-none">
            <span className="text-xs font-mono text-[var(--color-text-muted)] mr-2 whitespace-nowrap">
              Active: {objects.length}
            </span>
            <button
              onClick={handleReset}
              className="text-xs uppercase font-mono px-3.5 py-1.5 rounded-full border border-white/10 text-white hover:bg-white/8 hover:border-white/20 transition-all font-semibold cursor-pointer"
              data-cursor-interactive
            >
              Reset
            </button>
            <button
              onClick={toggleGravity}
              className="text-xs uppercase font-mono px-3.5 py-1.5 rounded-full border border-[var(--color-accent-blue)]/50 text-[var(--color-accent-blue)] hover:bg-[var(--color-accent-blue)]/10 transition-all font-semibold whitespace-nowrap cursor-pointer"
              data-cursor-interactive
            >
              {gravity[1] < 0 ? "Gravity ⇅" : "Inverted ⇅"}
            </button>

            <div className="w-px h-5 bg-white/10 mx-1"></div>

            <div className="flex rounded-full border border-white/10 p-0.5 bg-black/40">
              {(["random", "sphere", "box"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setSpawnType(t)}
                  className={`text-[10px] uppercase font-mono px-3 py-1 rounded-full transition-all cursor-pointer ${
                    spawnType === t
                      ? "bg-white text-black font-bold"
                      : "text-gray-400 hover:text-white"
                  }`}
                  data-cursor-interactive
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
