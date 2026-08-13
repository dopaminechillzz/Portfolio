"use client";

const ORBS = [
  {
    size: 600,
    color: "rgba(0, 212, 255, 0.04)",
    top: "10%",
    left: "-5%",
    animation: "float-orb-1 25s ease-in-out infinite",
  },
  {
    size: 500,
    color: "rgba(139, 92, 246, 0.05)",
    top: "35%",
    right: "-8%",
    animation: "float-orb-2 32s ease-in-out infinite",
  },
  {
    size: 450,
    color: "rgba(0, 212, 255, 0.03)",
    top: "60%",
    left: "10%",
    animation: "float-orb-3 28s ease-in-out infinite",
  },
  {
    size: 550,
    color: "rgba(139, 92, 246, 0.04)",
    top: "80%",
    right: "5%",
    animation: "float-orb-4 35s ease-in-out infinite",
  },
];

export default function FloatingOrbs() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 1 }}
      aria-hidden="true"
    >
      {ORBS.map((orb, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: orb.size,
            height: orb.size,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: "blur(100px)",
            top: orb.top,
            left: orb.left,
            right: orb.right,
            animation: orb.animation,
          }}
        />
      ))}
    </div>
  );
}
