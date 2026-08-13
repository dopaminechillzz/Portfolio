"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Lightning from "@/components/ui/hero-odyssey/lightning";
import ElasticHueSlider from "@/components/ui/hero-odyssey/elastic-hue-slider";
import OrbitingCirclesGlobeDemo from "@/components/ui/orbiting-circles-02";

// ─── Feature Item ───────────────────────────────────────────────────────────

interface FeatureItemProps {
  name: string;
  value: string;
  position: string;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ name, value, position }) => {
  return (
    <div
      className={`group absolute z-10 transition-all duration-300 hover:scale-110 ${position} pointer-events-auto`}
    >
      <div className="relative flex items-center gap-2">
        <div className="relative">
          <div className="h-2 w-2 rounded-full bg-white group-hover:animate-pulse" />
          <div className="absolute -inset-1 rounded-full bg-white/20 opacity-70 blur-sm transition-opacity duration-300 group-hover:opacity-100" />
        </div>
        <div className="relative text-white">
          <div className="font-medium transition-colors duration-300 group-hover:text-white">
            {name}
          </div>
          <div className="text-sm text-white/70 transition-colors duration-300">
            {value}
          </div>
          <div className="absolute -inset-2 -z-10 rounded-lg bg-white/10 opacity-70 blur-md transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      </div>
    </div>
  );
};

// ─── Main Hero ──────────────────────────────────────────────────────────────

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [lightningHue, setLightningHue] = useState(220);

  // GSAP entrance animations
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.to(headlineRef.current, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      delay: 0.5,
    })
      .to(
        subheadRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 1,
        },
        "-=0.8"
      )
      .to(
        ctaRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 1,
        },
        "-=0.8"
      );
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 1.5,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* ── Feature items (orbiting tech labels) ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="absolute inset-0 z-20 pointer-events-none"
      >
        <motion.div variants={itemVariants}>
          <FeatureItem
            name="Next.js"
            value="for framework"
            position="left-4 sm:left-10 top-[25%]"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <FeatureItem
            name="Three.js"
            value="for 3D"
            position="left-[20%] top-[18%]"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <FeatureItem
            name="Framer Motion"
            value="for animations"
            position="right-[20%] top-[18%]"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <FeatureItem
            name="WebGL Shaders"
            value="for lightning"
            position="right-4 sm:right-10 top-[25%]"
          />
        </motion.div>
      </motion.div>

      {/* ── Content Foreground ── */}
      <div className="container relative z-10 mx-auto flex h-full max-w-5xl flex-col justify-center px-6 pointer-events-none">
        {/* Headline */}
        <div className="mb-6 overflow-hidden pointer-events-auto">
          <p className="mb-4 font-mono text-sm uppercase tracking-widest text-[var(--color-accent-blue)] opacity-80">
            Hello, I&apos;m Priyansh Pal
          </p>
          <h1
            ref={headlineRef}
            className="heading-display text-5xl leading-[1.1] opacity-0 md:text-7xl lg:text-8xl"
            style={{ transform: "translateY(100%)" }}
          >
            Engineering the{" "}
            <span className="bg-gradient-to-r from-[var(--color-accent-blue)] to-[var(--color-accent-purple)] bg-clip-text text-transparent">
              Future
            </span>
            <br />
            with Agentic AI & Data.
          </h1>
        </div>

        {/* Subhead */}
        <div className="mb-12 max-w-2xl overflow-hidden pointer-events-auto">
          <p
            ref={subheadRef}
            className="text-lg leading-relaxed text-[var(--color-text-secondary)] opacity-0 md:text-xl"
            style={{ transform: "translateY(8px)" }}
          >
            I specialize in Data Science, Machine Learning, and Generative AI.
            I build autonomous Agentic AI systems and intelligent applications
            that transform raw data into actionable decision-making engines.
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          ref={ctaRef}
          className="flex translate-y-8 flex-col items-start gap-4 opacity-0 sm:flex-row pointer-events-auto"
        >
          <Link
            href="#projects"
            data-cursor-interactive
            className="rounded-full bg-white px-8 py-4 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-gray-200"
          >
            Explore Projects
          </Link>
          <button
            data-cursor-interactive
            className="rounded-full border border-white/20 px-8 py-4 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/10"
            style={{
              background: "rgba(255, 255, 255, 0.08)",
            }}
          >
            Download Resume
          </button>
        </div>

        {/* Hue slider — subtle, bottom-left */}
        <div className="absolute bottom-12 left-6 z-30 pointer-events-auto">
          <ElasticHueSlider
            value={lightningHue}
            onChange={setLightningHue}
            label="Adjust Hue"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 animate-bounce cursor-pointer flex-col items-center gap-2 opacity-50 transition-opacity hover:opacity-100">
        <span className="text-xs uppercase tracking-widest text-[#777]">
          Scroll
        </span>
        <div className="h-12 w-[1px] bg-gradient-to-b from-white/50 to-transparent" />
      </div>

      {/* ── Background elements ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0"
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Glowing circle */}
        <div className="absolute left-1/2 top-[55%] h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[rgba(0,212,255,0.15)] to-[rgba(139,92,246,0.08)] blur-3xl" />

        {/* Central lightning beam */}
        <div className="absolute left-1/2 top-0 h-full w-full -translate-x-1/2">
          <Lightning
            hue={lightningHue}
            xOffset={0}
            speed={1.4}
            intensity={0.55}
            size={2}
          />
        </div>

        {/* Subtle backing dark circle to maintain foreground text readability */}
        <div className="absolute left-1/2 top-[55%] z-5 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/85 blur-2xl pointer-events-none" />

        {/* Orbiting Circles Globe and Particle Sphere backdrop */}
        <div className="absolute left-1/2 top-[55%] z-10 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] pointer-events-auto flex items-center justify-center">
          <OrbitingCirclesGlobeDemo hue={lightningHue} />
        </div>
      </motion.div>
    </section>
  );
}
