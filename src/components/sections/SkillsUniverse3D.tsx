"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Stars,
  Sparkles,
  Text,
  QuadraticBezierLine,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";

// ─── Data: Skills organized into 4 orbital rings ────────────────────────────

interface Skill {
  name: string;
  href?: string;
}

interface Ring {
  name: string;
  radius: number;
  speed: number;
  heightBase: number;
  heightAmp: number;
  colors: string[];
  skills: Skill[];
}

function skillEntries(names: string[]): Skill[] {
  return names.map((name) => ({ name }));
}

const RINGS: Ring[] = [
  {
    name: "Core AI",
    radius: 4.5,
    speed: 0.15,
    heightBase: 0,
    heightAmp: 0.5,
    colors: ["#00D4FF", "#00B8E6", "#0099CC"],
    skills: [
      ...skillEntries([
        "Deep Learning",
        "Machine Learning",
        "Generative AI",
        "Agentic AI",
        "NLP",
      ]),
      { name: "Higgsfield", href: "https://higgsfield.ai/" },
    ],
  },
  {
    name: "Data Science",
    radius: 7.0,
    speed: 0.10,
    heightBase: 0,
    heightAmp: 0.6,
    colors: ["#8B5CF6", "#7C3AED", "#6D28D9"],
    skills: skillEntries([
      "Data Science",
      "Business Intelligence",
      "ETL",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Computer Vision",
      "Data Scraping",
      "BeautifulSoup",
      "Scrapy",
      "Selenium",
      "Playwright",
    ]),
  },
  {
    name: "Engineering",
    radius: 9.5,
    speed: 0.07,
    heightBase: 0.2,
    heightAmp: 0.6,
    colors: ["#5B8DEF", "#4F7FE0", "#6D9CF8"],
    skills: skillEntries([
      "Python",
      "PyTorch",
      "TensorFlow",
      "LangChain",
      "SQL",
      "MySQL",
      "MongoDB",
      "REST API",
      "Docker",
    ]),
  },
  {
    name: "Infrastructure",
    radius: 12.0,
    speed: 0.05,
    heightBase: 0,
    heightAmp: 0.5,
    colors: ["#A78BFA", "#C084FC", "#818CF8"],
    skills: skillEntries([
      "AWS",
      "Git",
      "Spark",
      "Kubernetes",
      "Tableau",
      "Power BI",
      "React",
      "Node.js",
      "TypeScript",
    ]),
  },
];

// ─── Utility: create radial glow sprite texture ─────────────────────────────

const glowTextureCache = new Map<string, THREE.CanvasTexture>();

function createGlowTexture(color: string): THREE.CanvasTexture {
  const cached = glowTextureCache.get(color);
  if (cached) return cached;

  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const half = size / 2;

  const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
  gradient.addColorStop(0, color);
  gradient.addColorStop(0.15, color + "CC");
  gradient.addColorStop(0.4, color + "44");
  gradient.addColorStop(0.7, color + "08");
  gradient.addColorStop(1, "transparent");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  glowTextureCache.set(color, tex);
  return tex;
}

// ─── Utility: create glitter particle texture ────────────────────────────────

const glitterTextureCache = new Map<string, THREE.CanvasTexture>();

function createGlitterTexture(color: string): THREE.CanvasTexture {
  const cached = glitterTextureCache.get(color);
  if (cached) return cached;

  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const half = size / 2;

  // Create a star/glitter shape
  ctx.fillStyle = color;
  ctx.beginPath();
  // 4-pointed star
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const outerR = half;
    const innerR = half * 0.3;
    const x1 = half + Math.cos(angle) * outerR;
    const y1 = half + Math.sin(angle) * outerR;
    const x2 = half + Math.cos(angle + Math.PI / 4) * innerR;
    const y2 = half + Math.sin(angle + Math.PI / 4) * innerR;

    if (i === 0) {
      ctx.moveTo(x1, y1);
    } else {
      ctx.lineTo(x1, y1);
    }
    ctx.lineTo(x2, y2);
  }
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  glitterTextureCache.set(color, tex);
  return tex;
}

// ─── Precompute neighbor pairs for constellation lines ──────────────────────

function getNeighborPairs(): Array<{ a: string; b: string }> {
  const pairs: Array<{ a: string; b: string }> = [];
  RINGS.forEach((ring) => {
    const n = ring.skills.length;
    for (let i = 0; i < n; i++) {
      pairs.push({
        a: ring.skills[i].name,
        b: ring.skills[(i + 1) % n].name,
      });
      if (n > 4) {
        pairs.push({
          a: ring.skills[i].name,
          b: ring.skills[(i + 2) % n].name,
        });
      }
    }
  });
  return pairs;
}

const NEIGHBOR_PAIRS = getNeighborPairs();

// ─── Internal: Glowing central core ──────────────────────────────────────────

function GlowCore() {
  const coreRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (coreRef.current) {
      gsap.from(coreRef.current.scale, {
        x: 0,
        y: 0,
        z: 0,
        duration: 2.2,
        ease: "elastic.out(1, 0.5)",
        delay: 0.1,
      });
    }
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.15;
      coreRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = t * 0.08;
    }
  });

  return (
    <group ref={coreRef}>
      {/* Inner glass sphere */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <MeshTransmissionMaterial
          color="#00D4FF"
          transmission={0.92}
          roughness={0.05}
          metalness={0.2}
          ior={1.6}
          thickness={0.8}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Middle aura halo */}
      <mesh>
        <sphereGeometry args={[1.55, 48, 48]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* Outer aura halo */}
      <mesh>
        <sphereGeometry args={[2.1, 48, 48]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.05}
          depthWrite={false}
        />
      </mesh>

      {/* Purple outer glow */}
      <mesh>
        <sphereGeometry args={[2.6, 32, 32]} />
        <meshBasicMaterial
          color="#8B5CF6"
          transparent
          opacity={0.03}
          depthWrite={false}
        />
      </mesh>

      {/* Sparkles wrapping the core */}
      <Sparkles
        count={60}
        scale={4}
        size={1.5}
        speed={0.5}
        opacity={0.6}
        color="#00D4FF"
      />
      <Sparkles
        count={30}
        scale={5}
        size={2}
        speed={0.3}
        opacity={0.4}
        color="#8B5CF6"
      />

      {/* Point light from core */}
      <pointLight intensity={2.5} color="#00D4FF" distance={15} decay={2} />
    </group>
  );
}

// ─── Internal: Starfield background ─────────────────────────────────────────

function StarfieldBackground() {
  return (
    <>
      <Stars
        radius={50}
        depth={50}
        count={1500}
        factor={4}
        saturation={0}
        fade
        speed={0.8}
      />
      <Sparkles
        count={200}
        scale={25}
        size={2}
        speed={0.3}
        opacity={0.5}
        color="#00D4FF"
      />
      <Sparkles
        count={150}
        scale={22}
        size={1.5}
        speed={0.4}
        opacity={0.4}
        color="#8B5CF6"
      />
    </>
  );
}

// ─── Internal: Ring indicator ───────────────────────────────────────────────

function RingIndicator({ radius, color }: { radius: number; color: string }) {
  return (
    <mesh rotation-x={Math.PI / 2}>
      <ringGeometry args={[radius - 0.04, radius + 0.04, 128]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.1}
        depthWrite={false}
      />
    </mesh>
  );
}

// ─── Internal: Text label for skill star ────────────────────────────────────

function StarLabel({
  text,
  isHovered,
  color,
}: {
  text: string;
  isHovered: boolean;
  color: string;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (groupRef.current) {
      gsap.to(groupRef.current.scale, {
        x: isHovered ? 1.15 : 1,
        y: isHovered ? 1.15 : 1,
        z: isHovered ? 1.15 : 1,
        duration: 0.3,
      });
    }
  }, [isHovered]);

  return (
    <group ref={groupRef} position={[0, 0.42, 0]}>
      {/* Subtle glow pill behind text */}
      <mesh position={[0, 0, -0.04]} scale={[text.length * 0.15 + 0.3, 0.22, 1]}>
        <planeGeometry />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={isHovered ? 0.2 : 0.06}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <Text
        fontSize={0.2}
        color={isHovered ? "#FFFFFF" : "#CCCCCC"}
        anchorX="center"
        anchorY="middle"
        font="/fonts/GeistMono-Bold.ttf"
        outlineWidth={0}
      >
        {text}
      </Text>
    </group>
  );
}

// ─── Internal: Single constellation star (skill node) ───────────────────────

interface ConstellationStarProps {
  skill: Skill;
  color: string;
  ringIndex: number;
  starIndex: number;
  totalInRing: number;
  radius: number;
  speed: number;
  heightBase: number;
  heightAmp: number;
  onHover: (skill: string | null) => void;
  hoveredSkill: string | null;
}

function ConstellationStar({
  skill,
  color,
  ringIndex,
  starIndex,
  totalInRing,
  radius,
  speed,
  heightBase,
  heightAmp,
  onHover,
  hoveredSkill,
}: ConstellationStarProps) {
  const groupRef = useRef<THREE.Group>(null);
  const crystalRef = useRef<THREE.Mesh>(null);
  const spriteRef = useRef<THREE.Sprite>(null);
  const glitterParticlesRef = useRef<THREE.Points>(null);
  const isHovered = hoveredSkill === skill.name;

  const glowTexture = useMemo(() => createGlowTexture(color), [color]);
  const phaseOffset = ringIndex * 15 * (Math.PI / 180);

  // Entrance animation: stars fly in from deep space (far background) like spaceships/stars
  useEffect(() => {
    if (!groupRef.current) return;

    const group = groupRef.current;
    const initialRadius = radius * 3.5; // Start from far background
    const initialHeight = heightBase + (Math.random() - 0.5) * 20;
    const initialAngle = (starIndex / totalInRing) * Math.PI * 2 + phaseOffset;

    // Set initial position far in the background
    group.scale.set(0, 0, 0);
    group.position.set(
      Math.cos(initialAngle) * initialRadius,
      initialHeight,
      Math.sin(initialAngle) * initialRadius
    );

    // Animate: fly in from deep space, scale up, and settle into orbit
    gsap.timeline()
      .to(group.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 1.5,
        ease: "power2.out",
        delay: 0.2 + ringIndex * 0.1 + starIndex * 0.04,
      })
      .to(group.position, {
        x: Math.cos(initialAngle) * radius,
        y: heightBase,
        z: Math.sin(initialAngle) * radius,
        duration: 2,
        ease: "power3.out",
        delay: 0.1 + ringIndex * 0.1 + starIndex * 0.03,
      }, 0)
      // Add a subtle "warp in" rotation effect
      .to(group.rotation, {
        y: Math.PI * 2,
        duration: 1.5,
        ease: "power2.out",
        delay: 0.1 + ringIndex * 0.1 + starIndex * 0.03,
      }, 0);
  }, [ringIndex, starIndex, totalInRing, radius, heightBase, phaseOffset]);

  // GSAP hover animation
  useEffect(() => {
    if (!groupRef.current) return;
    if (isHovered) {
      gsap.to(groupRef.current.scale, {
        x: 1.35,
        y: 1.35,
        z: 1.35,
        duration: 0.35,
        ease: "back.out(2)",
      });
      gsap.to(spriteRef.current?.material ?? {}, {
        opacity: 0.8,
        duration: 0.3,
        overwrite: true,
      });
      gsap.to(glitterParticlesRef.current?.material ?? {}, {
        opacity: 0.9,
        duration: 0.3,
        overwrite: true,
      });
    } else {
      gsap.to(groupRef.current.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 0.5,
        ease: "power2.out",
      });
      gsap.to(spriteRef.current?.material ?? {}, {
        opacity: 0.45,
        duration: 0.3,
        overwrite: true,
      });
      gsap.to(glitterParticlesRef.current?.material ?? {}, {
        opacity: 0.3,
        duration: 0.3,
        overwrite: true,
      });
    }
  }, [isHovered]);

  // Create glitter particles on mount
  useEffect(() => {
    if (!groupRef.current) return;

    const particleCount = 20;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const colors = new Float32Array(particleCount * 3);
    const alphas = new Float32Array(particleCount);
    const velocities = new Float32Array(particleCount * 3);

    const colorObj = new THREE.Color(color);

    for (let i = 0; i < particleCount; i++) {
      // Random position around the star
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 0.4 + Math.random() * 0.6;

      positions[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
      positions[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * r;
      positions[i * 3 + 2] = Math.cos(phi) * r;

      sizes[i] = 0.5 + Math.random() * 1.5;
      colors[i * 3] = colorObj.r;
      colors[i * 3 + 1] = colorObj.g;
      colors[i * 3 + 2] = colorObj.b;
      alphas[i] = 0.3 + Math.random() * 0.4;

      // Random velocity for twinkling movement
      velocities[i * 3] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("alpha", new THREE.BufferAttribute(alphas, 1));
    geometry.setAttribute("velocity", new THREE.BufferAttribute(velocities, 3));

    const glitterTexture = createGlitterTexture(color);
    const material = new THREE.PointsMaterial({
      map: glitterTexture,
      size: 1,
      vertexColors: true,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(geometry, material);
    glitterParticlesRef.current = particles;
    groupRef.current.add(particles);

    return () => {
      groupRef.current?.remove(particles);
      geometry.dispose();
      material.dispose();
      glitterTexture.dispose();
    };
  }, [color]);

  // Animate glitter particles
  useFrame((state) => {
    if (!glitterParticlesRef.current) return;

    const positions = glitterParticlesRef.current.geometry.attributes.position.array as Float32Array;
    const velocities = glitterParticlesRef.current.geometry.attributes.velocity.array as Float32Array;
    const alphas = glitterParticlesRef.current.geometry.attributes.alpha.array as Float32Array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < positions.length / 3; i++) {
      // Add subtle floating motion
      positions[i * 3] += velocities[i * 3] * Math.sin(t * 2 + i);
      positions[i * 3 + 1] += velocities[i * 3 + 1] * Math.cos(t * 1.5 + i);
      positions[i * 3 + 2] += velocities[i * 3 + 2] * Math.sin(t * 1.8 + i);

      // Twinkling effect - vary alpha
      alphas[i] = 0.3 + Math.sin(t * 3 + i * 0.5) * 0.2;
    }

    glitterParticlesRef.current.geometry.attributes.position.needsUpdate = true;
    glitterParticlesRef.current.geometry.attributes.alpha.needsUpdate = true;

    // Rotate the whole particle system slowly
    glitterParticlesRef.current.rotation.y += 0.002;
    glitterParticlesRef.current.rotation.x += 0.001;
  });

  // Orbital motion — each star independently computes its orbit position
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const angle =
      (starIndex / totalInRing) * Math.PI * 2 + t * speed + phaseOffset;

    groupRef.current.position.set(
      Math.cos(angle) * radius,
      heightBase + Math.sin(t * 0.3 + starIndex * 0.5) * heightAmp,
      Math.sin(angle) * radius
    );

    // Gentle crystal spin
    if (crystalRef.current) {
      crystalRef.current.rotation.y += 0.008;
      crystalRef.current.rotation.x += 0.004;
    }
  });

  const handleClick = () => {
    if (groupRef.current) {
      const currentScale = groupRef.current.scale.clone();
      gsap.timeline()
        .to(groupRef.current.scale, {
          x: 1.6,
          y: 1.6,
          z: 1.6,
          duration: 0.2,
          ease: "power2.out",
        })
        .to(groupRef.current.scale, {
          x: currentScale.x,
          y: currentScale.y,
          z: currentScale.z,
          duration: 0.3,
          ease: "power2.out",
        });
    }

    if (skill.href) {
      window.open(skill.href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        {/* Crystal core - octahedron */}
        <mesh
          ref={crystalRef}
          onClick={handleClick}
          onPointerEnter={() => {
            onHover(skill.name);
            document.body.style.cursor = "pointer";
          }}
          onPointerLeave={() => {
            onHover(null);
            document.body.style.cursor = "auto";
          }}
        >
          <octahedronGeometry args={[0.22, 0]} />
          <MeshTransmissionMaterial
            color={color}
            transmission={0.9}
            roughness={0.08}
            metalness={0.3}
            ior={1.5}
            thickness={0.5}
            envMapIntensity={1.8}
          />
        </mesh>

        {/* Glow sprite */}
        <sprite ref={spriteRef} scale={[1.05, 1.05, 1]}>
          <spriteMaterial
            map={glowTexture}
            transparent
            opacity={0.45}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>

        {/* Glitter particles */}
        {glitterParticlesRef.current && (
          <primitive object={glitterParticlesRef.current} />
        )}

        {/* Skill label */}
        <Float speed={2} rotationIntensity={0} floatIntensity={0.1}>
          <StarLabel text={skill.name} isHovered={isHovered} color={color} />
        </Float>
      </Float>
    </group>
  );
}

// ─── Internal: Compute star world position ──────────────────────────────────

// Returns world-space position accounting for main constellation rotation and ring rotation
function starWorldPosition(
  skill: string,
  time: number,
  mainRotation: number
): THREE.Vector3 | null {
  let ringIdx = -1;
  let skillIdx = -1;
  for (let ri = 0; ri < RINGS.length; ri++) {
    const si = RINGS[ri].skills.findIndex(
      (ringSkill) => ringSkill.name === skill
    );
    if (si !== -1) {
      ringIdx = ri;
      skillIdx = si;
      break;
    }
  }
  if (ringIdx === -1) return null;

  const ring = RINGS[ringIdx];
  const ringRotation = time * ring.speed + ringIdx * 15 * (Math.PI / 180);
  const angle =
    (skillIdx / ring.skills.length) * Math.PI * 2 +
    ringRotation +
    mainRotation;
  const height =
    ring.heightBase +
    Math.sin(time * 0.3 + skillIdx * 0.5) * ring.heightAmp;

  return new THREE.Vector3(
    Math.cos(angle) * ring.radius,
    height,
    Math.sin(angle) * ring.radius
  );
}

// ─── Internal: Connection line between two points ───────────────────────────

function ConnectionLine({
  start,
  end,
  color,
  opacity,
  lineWidth,
}: {
  start: THREE.Vector3;
  end: THREE.Vector3;
  color: string;
  opacity: number;
  lineWidth: number;
}) {
  const mid = new THREE.Vector3()
    .addVectors(start, end)
    .multiplyScalar(0.25); // arc strongly toward core

  return (
    <QuadraticBezierLine
      start={start}
      end={end}
      mid={mid}
      color={color}
      lineWidth={lineWidth}
      transparent
      opacity={opacity}
      depthWrite={false}
    />
  );
}

// ─── Internal: Constellation connections with throttled updates ─────────────

function ConstellationConnections({
  hoveredSkill,
}: {
  hoveredSkill: string | null;
}) {
  const frameRef = useRef(0);
  const [time, setTime] = useState(0);
  const [mainRotation, setMainRotation] = useState(0);

  // Throttle position updates to every 6 frames (~10/s instead of 60/s)
  useFrame((state) => {
    frameRef.current++;
    if (frameRef.current % 6 === 0) {
      setTime(state.clock.elapsedTime);
      setMainRotation(state.clock.elapsedTime * 0.025);
    }
  });

  return (
    <>
      {/* Ambient constellation lines */}
      {NEIGHBOR_PAIRS.map((pair) => {
        const startPos = starWorldPosition(pair.a, time, mainRotation);
        const endPos = starWorldPosition(pair.b, time, mainRotation);
        if (!startPos || !endPos) return null;
        const isHoverRelated =
          hoveredSkill &&
          (pair.a === hoveredSkill || pair.b === hoveredSkill);
        return (
          <ConnectionLine
            key={`${pair.a}-${pair.b}`}
            start={startPos}
            end={endPos}
            color={isHoverRelated ? "#00D4FF" : "#FFFFFF"}
            opacity={isHoverRelated ? 0.25 : 0.04}
            lineWidth={isHoverRelated ? 1.2 : 0.4}
          />
        );
      })}

      {/* Hover: star → core beam */}
      {hoveredSkill && (
        <ConnectionLine
          start={starWorldPosition(hoveredSkill, time, mainRotation)!}
          end={new THREE.Vector3(0, 0, 0)}
          color="#00D4FF"
          opacity={0.45}
          lineWidth={1.5}
        />
      )}
    </>
  );
}

// ─── Internal: Main constellation orchestrator ──────────────────────────────

function SkillsConstellation() {
  const mainGroupRef = useRef<THREE.Group>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  // The main group is NOT rotated via useFrame — instead we compute the
  // rotation in the star position math (mainRotation = time * 0.025).
  // This keeps everything deterministic without ref timing issues.
  useFrame((state) => {
    if (mainGroupRef.current) {
      mainGroupRef.current.rotation.y = state.clock.elapsedTime * 0.025;
    }
  });

  return (
    <>
      <StarfieldBackground />
      <GlowCore />

      {/* Ring indicators */}
      {RINGS.map((ring, i) => (
        <RingIndicator key={i} radius={ring.radius} color={ring.colors[0]} />
      ))}

      {/* Central rotating group for the entire constellation */}
      <group ref={mainGroupRef}>
        {/* Ring groups with stars */}
        {RINGS.map((ring, ringIdx) => (
          <RingGroup
            key={ringIdx}
            ring={ring}
            ringIndex={ringIdx}
            onHover={setHoveredSkill}
            hoveredSkill={hoveredSkill}
          />
        ))}
      </group>

      {/* Constellation connection lines (outside main group for simpler position math) */}
      <ConstellationConnections hoveredSkill={hoveredSkill} />
    </>
  );
}

// ─── Internal: A ring of stars rotating together ────────────────────────────

function RingGroup({
  ring,
  ringIndex,
  onHover,
  hoveredSkill,
}: {
  ring: Ring;
  ringIndex: number;
  onHover: (skill: string | null) => void;
  hoveredSkill: string | null;
}) {
  const groupRef = useRef<THREE.Group>(null);

  // Each star handles its own individual height oscillation and position
  // The ring group only provides rotational framing — stars position themselves
  // in a fixed circle within the ring and oscillate vertically

  return (
    <group ref={groupRef}>
      {ring.skills.map((skill, skillIdx) => (
        <ConstellationStar
          key={skill.name}
          skill={skill}
          color={ring.colors[skillIdx % ring.colors.length]}
          ringIndex={ringIndex}
          starIndex={skillIdx}
          totalInRing={ring.skills.length}
          radius={ring.radius}
          speed={ring.speed}
          heightBase={ring.heightBase}
          heightAmp={ring.heightAmp}
          onHover={onHover}
          hoveredSkill={hoveredSkill}
        />
      ))}
    </group>
  );
}

// ─── Exported: Skills Universe 3D ───────────────────────────────────────────

export default function SkillsUniverse3D() {
  const [showCanvas, setShowCanvas] = useState(false);
  const [allowHeavy3D, setAllowHeavy3D] = useState(true);

  // Performance safeguards
  useEffect(() => {
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update3DMode = () => {
      setAllowHeavy3D(
        !reducedMotionQuery.matches && !coarsePointerQuery.matches
      );
    };

    update3DMode();

    const timeoutId = window.setTimeout(() => setShowCanvas(true), 240);

    coarsePointerQuery.addEventListener("change", update3DMode);
    reducedMotionQuery.addEventListener("change", update3DMode);

    return () => {
      window.clearTimeout(timeoutId);
      coarsePointerQuery.removeEventListener("change", update3DMode);
      reducedMotionQuery.removeEventListener("change", update3DMode);
    };
  }, []);

  // Loading spinner
  if (!showCanvas) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[var(--color-accent-blue)] border-t-transparent rounded-full animate-spin opacity-50" />
      </div>
    );
  }

  // Fallback for reduced motion / mobile
  if (!allowHeavy3D) {
    return (
      <div className="container mx-auto px-6 max-w-4xl py-16">
        <div className="space-y-12">
          {RINGS.map((ring) => (
            <div key={ring.name}>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--color-accent-blue)] mb-4 opacity-60 font-mono">
                {ring.name}
              </h3>
              <div className="flex flex-wrap gap-3">
                {ring.skills.map((skill, i) => (
                  <div
                    key={skill.name}
                    className="glass-card px-5 py-3 rounded-full cursor-pointer
                      hover:shadow-[0_0_20px_rgba(0,212,255,0.25)] hover:border-[var(--color-accent-blue)]
                      transition-all duration-300 hover:scale-105"
                    data-cursor-interactive
                    style={{ transitionDelay: `${i * 30}ms` }}
                  >
                    {skill.href ? (
                      <a
                        href={skill.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${skill.name} in a new tab`}
                        className="font-mono text-sm tracking-wider text-white/90"
                      >
                        {skill.name}
                      </a>
                    ) : (
                      <span className="font-mono text-sm tracking-wider text-white/90">
                        {skill.name}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Full 3D constellation
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        minHeight: "500px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 16], fov: 60 }}
      >
        {/* Atmospheric fog for depth */}
        <fog attach="fog" args={["#060606", 12, 35]} />

        {/* Cosmic environment */}
        <Environment preset="night" background={false} />

        {/* Lighting */}
        <ambientLight intensity={0.15} color="#222244" />
        <directionalLight
          position={[15, 10, 15]}
          intensity={0.8}
          color="#00D4FF"
        />
        <directionalLight
          position={[-15, -5, -10]}
          intensity={0.6}
          color="#8B5CF6"
        />
        <pointLight
          position={[0, 5, 8]}
          intensity={0.3}
          color="#334466"
          distance={25}
        />

        <SkillsConstellation />
      </Canvas>
    </div>
  );
}
