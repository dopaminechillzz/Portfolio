"use client";

import React from "react";
import ParticleSphereAnimation from "@/components/ui/orbiting-circles-02-utils/particalsphear";

interface OrbitingCirclesGlobeDemoProps {
  hue?: number;
}

const orbits = [
  {
    size: "w-110 h-110 md:w-180 md:h-180",
    duration: 18,
    icons: [
      { src: "https://cdn.simpleicons.org/supabase/3FCF8E", alt: "Supabase", angle: -60 },
      { src: "https://cdn.simpleicons.org/googlegemini/8E75C2", alt: "Gemini", angle: 0 },
      { src: "https://cdn.simpleicons.org/make/EA4335", alt: "Make", angle: 60 },
    ],
  },
  {
    size: "w-150 h-150 md:w-220 md:h-220",
    duration: 24,
    icons: [
      { src: "https://cdn.simpleicons.org/figma/F24E1B", alt: "Figma", angle: 0 },
      { src: "https://cdn.simpleicons.org/slack/4A154B", alt: "Slack", angle: -90 },
    ],
  },
  {
    size: "w-180 h-180 md:w-265 md:h-265",
    duration: 30,
    icons: [
      { src: "https://cdn.simpleicons.org/anthropic/CC997A", alt: "Claude", angle: -60 },
      { src: "https://cdn.simpleicons.org/react/61DAFB", alt: "React", angle: 0 },
      { src: "https://cdn.simpleicons.org/python/3776AB", alt: "Python", angle: 60 },
    ],
  },
];

export default function OrbitingCirclesGlobeDemo({ hue = 220 }: OrbitingCirclesGlobeDemoProps) {
  // Generate HSL color values dynamically matching the lightning hue state
  const blueAccent = `hsl(${hue}, 100%, 60%)`;
  const purpleAccent = `hsl(${(hue + 50) % 360}, 100%, 65%)`;

  return (
    <div className="relative w-full h-110 md:h-160 overflow-hidden flex justify-center items-center pointer-events-none select-none">
      <style>{`
        @keyframes orbit-cw {
          from { transform: rotate(var(--start-angle)) }
          to   { transform: rotate(calc(var(--start-angle) + 360deg)) }
        }
        @keyframes orbit-ccw {
          from { transform: rotate(var(--start-angle)) }
          to   { transform: rotate(calc(var(--start-angle) - 360deg)) }
        }
        @keyframes counter-cw {
          from { transform: rotate(var(--counter-offset, 0deg)) }
          to   { transform: rotate(calc(var(--counter-offset, 0deg) - 360deg)) }
        }
        @keyframes counter-ccw {
          from { transform: rotate(var(--counter-offset, 0deg)) }
          to   { transform: rotate(calc(var(--counter-offset, 0deg) + 360deg)) }
        }
      `}</style>

      {/* Center particle globe */}
      <div className="absolute aspect-square pointer-events-auto w-75 md:w-145 z-10 flex items-center justify-center">
        <ParticleSphereAnimation
          particleCount={160}
          radius={110}
          blueAccent={blueAccent}
          purpleAccent={purpleAccent}
        />
      </div>

      {/* Orbiting rings */}
      {orbits.map((orbit, index) => {
        const isCW = index % 2 === 0;
        const orbitAnim = isCW ? "orbit-cw" : "orbit-ccw";
        const counterAnim = isCW ? "counter-cw" : "counter-ccw";

        const allIcons = [
          ...orbit.icons,
          ...orbit.icons.map((ic) => ({
            ...ic,
            angle: ic.angle + 180,
            alt: `${ic.alt}-mirror`,
          })),
        ];

        return (
          <div
            key={index}
            className={`absolute rounded-full border border-white/5 bg-transparent ${orbit.size} flex items-center justify-center pointer-events-none`}
          >
            {allIcons.map((iconData, iconIndex) => (
              <div
                key={iconIndex}
                className="absolute top-0 left-1/2 h-1/2 -ml-8 origin-bottom flex flex-col justify-start items-center pointer-events-none"
                style={
                  {
                    "--start-angle": `${iconData.angle}deg`,
                    animation: `${orbitAnim} ${orbit.duration}s linear infinite`,
                  } as React.CSSProperties
                }
              >
                <button
                  key={iconIndex}
                  className="p-3 sm:p-4 border border-white/10 rounded-full bg-black/85 backdrop-blur-sm -mt-8 relative z-10 hover:border-white/30 transition-colors pointer-events-auto cursor-pointer focus:outline-none"
                  data-cursor-interactive
                  style={
                    {
                      "--counter-offset": `${-iconData.angle}deg`,
                      animation: `${counterAnim} ${orbit.duration}s linear infinite`,
                    } as React.CSSProperties
                  }
                  onClick={() => {
                    // Trigger click sound helper if accessible on window
                    if (typeof window !== "undefined" && (window as any).playClickSound) {
                      try {
                        (window as any).playClickSound();
                      } catch (err) {}
                    }
                  }}
                >
                  <img
                    src={iconData.src}
                    alt={iconData.alt}
                    width={32}
                    height={32}
                    className="w-6 h-6 md:w-8 md:h-8 hover:scale-110 transition-transform select-none pointer-events-none"
                    onError={(e) => {
                      // Fallback in case Simple Icons CDN has issues
                      const target = e.target as HTMLImageElement;
                      target.src = `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=64&placeholder=true`;
                    }}
                  />
                </button>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
