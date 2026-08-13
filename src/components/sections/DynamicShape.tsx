"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import * as THREE from "three";
import { PhysicsObject } from "./PhysicsPlayground";

interface DynamicShapeProps {
  obj: PhysicsObject;
  dragContext: React.MutableRefObject<{
    draggedId: number | null;
    offset: THREE.Vector3;
    pointerPos: THREE.Vector3;
  }>;
}

export function DynamicShape({ obj, dragContext }: DynamicShapeProps) {
  const bodyRef = useRef<any>(null);

  // Implement physical spring force in frame ticks
  useFrame(() => {
    if (!bodyRef.current) return;

    if (dragContext.current.draggedId === obj.id) {
      const position = bodyRef.current.translation();
      const currentVel = bodyRef.current.linvel();

      // target position at z=0
      const targetPos = new THREE.Vector3()
        .copy(dragContext.current.pointerPos)
        .sub(dragContext.current.offset);

      const dist = new THREE.Vector3(
        targetPos.x - position.x,
        targetPos.y - position.y,
        0
      );

      // Spring-based attraction mathematics
      const springStrength = 40;
      const dampingForce = 0.18;
      const mass = bodyRef.current.mass();

      const targetVx = dist.x * springStrength;
      const targetVy = dist.y * springStrength;

      // Apply proportional impulse force
      const impulseX = (targetVx - currentVel.x) * mass * dampingForce;
      const impulseY = (targetVy - currentVel.y) * mass * dampingForce;

      bodyRef.current.applyImpulse(
        { x: impulseX, y: impulseY, z: 0 },
        true
      );
    }
  });

  const handlePointerDown = (e: any) => {
    e.stopPropagation();

    if (!bodyRef.current) return;

    // Trigger cursor grab styling helper on active document element if pointer is captured
    try {
      e.target.setPointerCapture(e.pointerId);
    } catch (e) {}

    const bodyTranslation = bodyRef.current.translation();
    const bodyPos = new THREE.Vector3(bodyTranslation.x, bodyTranslation.y, 0);

    dragContext.current.draggedId = obj.id;
    // Calculate precise offset between click intersection point and the rigid body center
    dragContext.current.offset.copy(e.point).sub(bodyPos);
    dragContext.current.offset.z = 0;
  };

  const handlePointerUp = (e: any) => {
    e.stopPropagation();
    try {
      e.target.releasePointerCapture(e.pointerId);
    } catch (e) {}
    if (dragContext.current.draggedId === obj.id) {
      dragContext.current.draggedId = null;
    }
  };

  return (
    <RigidBody
      ref={bodyRef}
      position={obj.position}
      type="dynamic"
      colliders={obj.type === "sphere" ? "ball" : "cuboid"}
      enabledTranslations={[true, true, false]} // Locked to X & Y axis
      enabledRotations={[false, false, true]}    // Rotate only around Z axis
      linearDamping={0.4}
      angularDamping={0.45}
      restitution={0.65} // Nice, bouncy collision reactions
      friction={0.25}    // Slides smoothly on slopes
    >
      <mesh
        onPointerDown={(e) => {
          handlePointerDown(e);
          document.body.style.cursor = "grabbing";
        }}
        onPointerUp={(e) => {
          handlePointerUp(e);
          document.body.style.cursor = "grab";
        }}
        onPointerOver={() => {
          document.body.style.cursor = "grab";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
        castShadow
      >
        {obj.type === "sphere" ? (
          // 16x16 segments represents a great balance between visual smoothness and WebGL vertex counts
          <sphereGeometry args={[obj.size, 16, 16]} />
        ) : (
          <boxGeometry args={[obj.size * 2, obj.size * 2, obj.size * 2]} />
        )}

        {/* Cinematic Translucent Cyberpunk Glass Material */}
        <meshPhysicalMaterial
          color={obj.color}
          roughness={0.12}
          metalness={0.25}
          transmission={0.82}
          thickness={0.5}
          ior={1.48}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          emissive={obj.color}
          emissiveIntensity={0.3}
        />
      </mesh>
    </RigidBody>
  );
}
