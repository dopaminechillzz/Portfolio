"use client";

import React, { useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { RigidBody, CuboidCollider } from "@react-three/rapier";
import * as THREE from "three";
import { PhysicsObject } from "./PhysicsPlayground";
import { DynamicShape } from "./DynamicShape";

interface SceneElementsProps {
  objects: PhysicsObject[];
  spawnObject: (point: { x: number; y: number }) => void;
  isMobile: boolean;
}

export function SceneElements({
  objects,
  spawnObject,
  isMobile,
}: SceneElementsProps) {
  const { width, height } = useThree((state) => state.viewport);

  // Reference for the raycast background plane
  const planeRef = useRef<THREE.Mesh>(null);

  // Centered rotating obstacle (windmill bumper)
  const spinnerRef = useRef<any>(null);

  // Global drag context to coordinate cursor movement across multiple shapes
  // This ref keeps updates instant and highly responsive.
  const dragContext = useRef({
    draggedId: null as number | null,
    offset: new THREE.Vector3(),
    pointerPos: new THREE.Vector3(),
  });

  // Released grab when pointer goes up anywhere in window
  useEffect(() => {
    const handleGlobalPointerUp = () => {
      dragContext.current.draggedId = null;
    };

    window.addEventListener("pointerup", handleGlobalPointerUp);
    return () => {
      window.removeEventListener("pointerup", handleGlobalPointerUp);
    };
  }, []);

  // Update spinner rotation dynamically using its kinematic body
  useFrame((state) => {
    if (spinnerRef.current) {
      const elapsed = state.clock.getElapsedTime();
      const rotationSpeed = isMobile ? 0.95 : 1.2;
      // Rotation around Z axis
      const q = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 0, 1),
        elapsed * rotationSpeed
      );
      spinnerRef.current.setNextKinematicRotation(q);
    }
  });

  return (
    <group>
      {/*
        Raycast Plane (fills the viewport at Z=0)
        Clicks on this background plane spawn new objects.
        Hovering and moving update the global cursor target pointer.
      */}
      <mesh
        ref={planeRef}
        position={[0, 0, 0]}
        onPointerDown={(e) => {
          // If clicked specifically on the background plane (not an obstacle/item)
          if (e.target === planeRef.current) {
            spawnObject({ x: e.point.x, y: e.point.y });
          }
        }}
        onPointerMove={(e) => {
          dragContext.current.pointerPos.copy(e.point);
        }}
      >
        <planeGeometry args={[100, 100]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      {/* ── Outer Bounds (Contain shapes inside viewport limits) ── */}

      {/* Floor */}
      <RigidBody
        type="fixed"
        position={[0, -height / 2 - 0.4, 0]}
        friction={0.4}
        restitution={0.4}
      >
        <CuboidCollider args={[width / 2 + 2, 0.4, 2]} />
        {/* Visual glass plate floor */}
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[width, 0.05, 1.2]} />
          <meshPhysicalMaterial
            color="#8B5CF6"
            transparent
            opacity={0.15}
            roughness={0.2}
            metalness={0.8}
            emissive="#8B5CF6"
            emissiveIntensity={0.25}
          />
        </mesh>
      </RigidBody>

      {/* Ceiling */}
      <RigidBody
        type="fixed"
        position={[0, height / 2 + 0.4, 0]}
        friction={0.2}
        restitution={0.2}
      >
        <CuboidCollider args={[width / 2 + 2, 0.4, 2]} />
      </RigidBody>

      {/* Left Boundary Wall */}
      <RigidBody
        type="fixed"
        position={[-width / 2 - 0.4, 0, 0]}
        friction={0.2}
        restitution={0.3}
      >
        <CuboidCollider args={[0.4, height / 2 + 2, 2]} />
      </RigidBody>

      {/* Right Boundary Wall */}
      <RigidBody
        type="fixed"
        position={[width / 2 + 0.4, 0, 0]}
        friction={0.2}
        restitution={0.3}
      >
        <CuboidCollider args={[0.4, height / 2 + 2, 2]} />
      </RigidBody>

      {/*
        Front & Back constraint shields:
        Narrow slot width of 0.9 units keeps dynamic models strictly
        operating in a 2D plane (no vertical tipping/Z slide).
      */}
      <RigidBody type="fixed" position={[0, 0, -0.45]}>
        <CuboidCollider args={[width / 2 + 3, height / 2 + 3, 0.05]} />
      </RigidBody>
      <RigidBody type="fixed" position={[0, 0, 0.45]}>
        <CuboidCollider args={[width / 2 + 3, height / 2 + 3, 0.05]} />
      </RigidBody>

      {/* ── Obstacles: Static Glass Ramps and Kinematic Spinners ── */}

      {/* Left Slope Ramp (Tilts right) */}
      <RigidBody
        type="fixed"
        position={[-width * 0.23, height * 0.12, 0]}
        rotation={[0, 0, -0.38]}
        friction={0.2}
        restitution={0.65}
      >
        <mesh>
          <boxGeometry args={[width * 0.32, 0.15, 1.0]} />
          <meshPhysicalMaterial
            roughness={0.15}
            metalness={0.25}
            transmission={0.88}
            thickness={0.4}
            color="#00D4FF"
            emissive="#00D4FF"
            emissiveIntensity={0.18}
          />
        </mesh>
        {/* Glow edge line */}
        <mesh position={[0, 0, 0.51]}>
          <boxGeometry args={[width * 0.32, 0.16, 0.02]} />
          <meshBasicMaterial color="#00D4FF" transparent opacity={0.65} />
        </mesh>
      </RigidBody>

      {/* Right Slope Ramp (Tilts left) */}
      <RigidBody
        type="fixed"
        position={[width * 0.23, -height * 0.12, 0]}
        rotation={[0, 0, 0.38]}
        friction={0.2}
        restitution={0.65}
      >
        <mesh>
          <boxGeometry args={[width * 0.32, 0.15, 1.0]} />
          <meshPhysicalMaterial
            roughness={0.15}
            metalness={0.25}
            transmission={0.88}
            thickness={0.4}
            color="#8B5CF6"
            emissive="#8B5CF6"
            emissiveIntensity={0.18}
          />
        </mesh>
        {/* Glow edge line */}
        <mesh position={[0, 0, 0.51]}>
          <boxGeometry args={[width * 0.32, 0.16, 0.02]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.65} />
        </mesh>
      </RigidBody>

      {/* Bottom Central Bounce Shelf / Pad */}
      <RigidBody
        type="fixed"
        position={[0, -height * 0.28, 0]}
        friction={0.3}
        restitution={0.8} // Extremely punchy trampoline feel
      >
        <mesh>
          <boxGeometry args={[width * 0.22, 0.15, 1.0]} />
          <meshPhysicalMaterial
            roughness={0.2}
            metalness={0.3}
            transmission={0.9}
            thickness={0.3}
            color="#8B5CF6"
            emissive="#8B5CF6"
            emissiveIntensity={0.3}
          />
        </mesh>
        <mesh position={[0, 0, 0.51]}>
          <boxGeometry args={[width * 0.22, 0.16, 0.02]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.8} />
        </mesh>
      </RigidBody>

      {/* Kinematic Spinning Windmill Paddle */}
      <RigidBody
        ref={spinnerRef}
        type="kinematicPosition"
        position={[0, height * 0.18, 0]}
        friction={0.15}
        restitution={0.7}
      >
        <mesh>
          <boxGeometry args={[width * 0.24, 0.15, 0.9]} />
          <meshPhysicalMaterial
            roughness={0.1}
            metalness={0.3}
            transmission={0.95}
            thickness={0.5}
            color="#00D4FF"
            emissive="#00D4FF"
            emissiveIntensity={0.35}
          />
        </mesh>
        <mesh position={[0, 0, 0.46]}>
          <boxGeometry args={[width * 0.24, 0.16, 0.02]} />
          <meshBasicMaterial color="#00D4FF" transparent opacity={0.85} />
        </mesh>
      </RigidBody>

      {/* Ambient Plinko Pegs (makes dropping shapes bounce details more chaotic) */}
      <RigidBody
        type="fixed"
        position={[-width * 0.08, height * 0.02, 0]}
        restitution={0.85}
        friction={0.1}
      >
        <mesh rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.08, 0.08, 0.9, 8]} />
          <meshPhysicalMaterial color="#8B5CF6" roughness={0.1} metalness={0.9} emissive="#8B5CF6" />
        </mesh>
      </RigidBody>

      <RigidBody
        type="fixed"
        position={[width * 0.08, height * 0.02, 0]}
        restitution={0.85}
        friction={0.1}
      >
        <mesh rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.08, 0.08, 0.9, 8]} />
          <meshPhysicalMaterial color="#00D4FF" roughness={0.1} metalness={0.9} emissive="#00D4FF" />
        </mesh>
      </RigidBody>

      {/* Render falling bodies */}
      {objects.map((obj) => (
        <DynamicShape key={obj.id} obj={obj} dragContext={dragContext} />
      ))}
    </group>
  );
}
