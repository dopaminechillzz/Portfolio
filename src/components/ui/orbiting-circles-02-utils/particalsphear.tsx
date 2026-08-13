"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  z: number;
  r: number;
  color: string;
}

interface ParticleSphereProps {
  className?: string;
  particleCount?: number;
  radius?: number;
  blueAccent?: string;
  purpleAccent?: string;
}

export default function ParticleSphereAnimation({
  className = "",
  particleCount = 180,
  radius = 120,
  blueAccent = "#00D4FF",
  purpleAccent = "#8B5CF6",
}: ParticleSphereProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rotationRef = useRef({ x: 0.002, y: 0.002 });
  const isHoveredRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;

    // Fit canvas scale to high PPI/Retina displays
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const particles: Particle[] = [];
    const focus = 300; // Focal length for 3D projection

    // Fibonacci sphere algorithm to distribute coordinates uniformly on a sphere surface
    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(1 - 2 * (i / particleCount));
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      const color = Math.random() > 0.45 ? blueAccent : purpleAccent;
      particles.push({
        x,
        y,
        z,
        r: 1.0 + Math.random() * 2.0,
        color
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - width / 2;
      const y = e.clientY - rect.top - height / 2;

      // Map mouse position to rotational velocity with smooth dampening
      rotationRef.current.y = (x / width) * 0.015;
      rotationRef.current.x = -(y / height) * 0.015;
      isHoveredRef.current = true;
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      const parent = canvas.parentElement;
      width = parent.clientWidth || 300;
      height = parent.clientHeight || 300;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    window.addEventListener("resize", handleResize);
    // Trigger initial layout
    handleResize();

    const animate = () => {
      // Clear viewport
      ctx.clearRect(0, 0, width, height);

      // Return gradually to default cosmic rotation if not hovered
      if (!isHoveredRef.current) {
        rotationRef.current.x += (0.002 - rotationRef.current.x) * 0.05;
        rotationRef.current.y += (0.002 - rotationRef.current.y) * 0.05;
      }

      const cosX = Math.cos(rotationRef.current.x);
      const sinX = Math.sin(rotationRef.current.x);
      const cosY = Math.cos(rotationRef.current.y);
      const sinY = Math.sin(rotationRef.current.y);

      const projected: Array<{xProj: number; yProj: number; zVal: number; origin: Particle}> = [];

      // Rotate vectors and calculate screen projections
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // 3D Rotations (Y-axis, then X-axis)
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;

        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        p.x = x1;
        p.y = y2;
        p.z = z2;

        const perspective = focus / (z2 + focus + radius);
        const xProj = x1 * perspective + width / 2;
        const yProj = y2 * perspective + height / 2;

        projected.push({ xProj, yProj, zVal: z2, origin: p });
      }

      // Depth sort (Painter's Algorithm) to draw background items first
      projected.sort((a, b) => b.zVal - a.zVal);

      // Render networking plexus lines
      ctx.lineWidth = 0.5;
      const maxDistance = 45;

      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];
          const dx = p1.xProj - p2.xProj;
          const dy = p1.yProj - p2.yProj;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Connect nearby points that reside in similar depth planes (avoids cross-sphere lines)
          if (dist < maxDistance && Math.abs(p1.zVal - p2.zVal) < 40) {
            const alpha = (1 - dist / maxDistance) * 0.15 * (1 - (p1.zVal + radius) / (2 * radius + focus));
            ctx.strokeStyle = p1.origin.color;
            ctx.globalAlpha = Math.max(0, alpha);
            ctx.beginPath();
            ctx.moveTo(p1.xProj, p1.yProj);
            ctx.lineTo(p2.xProj, p2.yProj);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1.0;

      // Draw glowing particle nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const depthPercent = (p.zVal + radius) / (2 * radius); // 0 at front, 1 at back
        const scaleVal = 0.3 + 0.7 * (1 - depthPercent);
        const finalRadius = p.origin.r * scaleVal;
        const opacity = 0.15 + 0.85 * (1 - depthPercent);

        ctx.beginPath();
        const gradient = ctx.createRadialGradient(
          p.xProj, p.yProj, 0,
          p.xProj, p.yProj, finalRadius * 2
        );
        gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
        gradient.addColorStop(0.3, p.origin.color);
        gradient.addColorStop(1, "transparent");

        ctx.fillStyle = gradient;
        ctx.arc(p.xProj, p.yProj, finalRadius * 3, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (canvas) {
        canvas.removeEventListener("mousemove", handleMouseMove);
        canvas.removeEventListener("mouseleave", handleMouseLeave);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, [particleCount, radius, blueAccent, purpleAccent]);

  return (
    <div ref={containerRef} className={`w-full h-full relative ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full block cursor-grab active:cursor-grabbing" />
    </div>
  );
}
