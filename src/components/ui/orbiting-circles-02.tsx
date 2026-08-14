"use client";

import React from "react";
import ParticleSphereAnimation from "@/components/ui/orbiting-circles-02-utils/particalsphear";
import {
  Database,
  Sparkles,
  Network,
  PenTool,
  Hash,
  MessageSquare,
  Hexagon,
  TerminalSquare
} from "lucide-react";

interface OrbitingCirclesGlobeDemoProps {
  hue?: number;
}

const orbits = [
  {
    size: "w-110 h-110 md:w-180 md:h-180",
    duration: 18,
    icons: [
      { Icon: Database, alt: "Supabase", angle: -60, color: "text-emerald-500" },
      { Icon: Sparkles, alt: "Gemini", angle: 0, color: "text-purple-500" },
      { Icon: Network, alt: "Make", angle: 60, color: "text-red-500" },
    ],
  },
  {
    size: "w-150 h-150 md:w-220 md:h-220",
    duration: 24,
    icons: [
      { Icon: PenTool, alt: "Figma", angle: 0, color: "text-orange-500" },
      { Icon: Hash, alt: "Slack", angle: -90, color: "text-pink-500" },
    ],
  },
  {
    size: "w-180 h-180 md:w-265 md:h-265",
    duration: 30,
    icons: [
      { Icon: MessageSquare, alt: "Claude", angle: -60, color: "text-orange-400" },
      { Icon: Hexagon, alt: "React", angle: 0, color: "text-cyan-400" },
      { Icon: TerminalSquare, alt: "Python", angle: 60, color: "text-blue-500" },
    ],
  },
];

export default function OrbitingCirclesGlobeDemo({ hue = 220 }: OrbitingCirclesGlobeDemoProps) {
  // Generate HSL color values dynamically matching the lightning hue state
  // to ensure ParticleSphereAnimation works correctly
  const blueAccent = `hsl(${hue}, 100%, 60%)`;
  const purpleAccent = `hsl(${(hue + 50) % 360}, 100%, 65%)`;

  return (
    <div className="relative w-full h-110 md:h-160 overflow-hidden flex justify-center pointer-events-none select-none">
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
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 aspect-square pointer-events-auto w-75 md:w-145 z-10 flex items-center justify-center">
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
            className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full border border-border ${orbit.size}`}
          >
            {allIcons.map((iconData, iconIndex) => {
              const IconComp = iconData.Icon;

              return (
                <div
                  key={iconIndex}
                  className="absolute top-0 left-1/2 h-1/2 -ml-8 origin-bottom flex flex-col justify-start items-center"
                  style={
                    {
                      "--start-angle": `${iconData.angle}deg`,
                      animation: `${orbitAnim} ${orbit.duration}s linear infinite`,
                    } as React.CSSProperties
                  }
                >
                  <div
                    className="p-3 sm:p-4 border border-border rounded-full bg-background -mt-8 relative z-10"
                    style={
                      {
                        "--counter-offset": `${-iconData.angle}deg`,
                        animation: `${counterAnim} ${orbit.duration}s linear infinite`,
                      } as React.CSSProperties
                    }
                  >
                    <IconComp
                      className={`w-6 h-6 md:w-8 md:h-8 ${iconData.color}`}
                      aria-label={iconData.alt}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
