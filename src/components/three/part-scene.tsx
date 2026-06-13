"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PresentationControls, RoundedBox } from "@react-three/drei";
import type { Group } from "three";

const ACCENT = "#FFD100";
const ACCENT_DARK = "#C7A300";

/** A single wheel: laid on its side so the axle runs across the car, spins in place. */
function Wheel({ position }: { position: [number, number, number] }) {
  const spin = useRef<Group>(null);

  useFrame((_, delta) => {
    if (spin.current) spin.current.rotation.y -= delta * 1.1;
  });

  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]}>
      <group ref={spin}>
        {/* tyre */}
        <mesh castShadow>
          <cylinderGeometry args={[0.56, 0.56, 0.42, 40]} />
          <meshStandardMaterial color="#16140f" metalness={0.2} roughness={0.85} />
        </mesh>
        {/* rim */}
        <mesh position={[0, 0.01, 0]}>
          <cylinderGeometry args={[0.34, 0.34, 0.46, 32]} />
          <meshStandardMaterial color="#d4cfc4" metalness={0.95} roughness={0.22} />
        </mesh>
        {/* spokes */}
        {Array.from({ length: 5 }, (_, i) => {
          const angle = (i / 5) * Math.PI * 2;
          return (
            <mesh key={i} position={[0, 0.235, 0]} rotation={[0, angle, 0]}>
              <boxGeometry args={[0.5, 0.05, 0.1]} />
              <meshStandardMaterial color="#bdb8ad" metalness={0.9} roughness={0.3} />
            </mesh>
          );
        })}
        {/* hub cap */}
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.06, 24]} />
          <meshStandardMaterial color={ACCENT} metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

function SportsCar() {
  const car = useRef<Group>(null);

  useFrame((_, delta) => {
    if (car.current) car.current.rotation.y += delta * 0.16;
  });

  const bodyMaterial = (
    <meshStandardMaterial color={ACCENT} metalness={0.55} roughness={0.32} />
  );

  return (
    <group ref={car} rotation={[0, -0.5, 0]} position={[0, 0.05, 0]} scale={0.92}>
      {/* main body */}
      <RoundedBox args={[4.3, 0.62, 1.78]} radius={0.26} smoothness={4} position={[0, 0.2, 0]} castShadow>
        {bodyMaterial}
      </RoundedBox>

      {/* front hood */}
      <RoundedBox args={[1.6, 0.42, 1.66]} radius={0.2} smoothness={4} position={[1.45, 0.07, 0]} castShadow>
        {bodyMaterial}
      </RoundedBox>

      {/* rear deck */}
      <RoundedBox args={[1.25, 0.54, 1.72]} radius={0.22} smoothness={4} position={[-1.45, 0.18, 0]} castShadow>
        {bodyMaterial}
      </RoundedBox>

      {/* side skirts */}
      <mesh position={[0, -0.12, 0.9]} castShadow>
        <boxGeometry args={[3.4, 0.16, 0.12]} />
        <meshStandardMaterial color={ACCENT_DARK} metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.12, -0.9]} castShadow>
        <boxGeometry args={[3.4, 0.16, 0.12]} />
        <meshStandardMaterial color={ACCENT_DARK} metalness={0.5} roughness={0.4} />
      </mesh>

      {/* glass cabin / greenhouse */}
      <RoundedBox args={[2.0, 0.6, 1.5]} radius={0.28} smoothness={4} position={[-0.1, 0.66, 0]} castShadow>
        <meshStandardMaterial
          color="#14130f"
          metalness={0.3}
          roughness={0.08}
          transparent
          opacity={0.62}
        />
      </RoundedBox>

      {/* headlights */}
      {[0.58, -0.58].map((z) => (
        <RoundedBox key={`hl-${z}`} args={[0.14, 0.2, 0.42]} radius={0.06} smoothness={3} position={[2.2, 0.16, z]}>
          <meshStandardMaterial
            color="#fff4e2"
            emissive="#ffd9a0"
            emissiveIntensity={1.3}
            roughness={0.2}
          />
        </RoundedBox>
      ))}

      {/* taillight bar */}
      <RoundedBox args={[0.12, 0.16, 1.25]} radius={0.05} smoothness={3} position={[-2.05, 0.26, 0]}>
        <meshStandardMaterial
          color={ACCENT}
          emissive="#ffb300"
          emissiveIntensity={1.1}
          roughness={0.3}
        />
      </RoundedBox>

      {/* rear wing */}
      <mesh position={[-1.95, 0.52, 0.62]} castShadow>
        <boxGeometry args={[0.12, 0.42, 0.1]} />
        <meshStandardMaterial color={ACCENT_DARK} metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[-1.95, 0.52, -0.62]} castShadow>
        <boxGeometry args={[0.12, 0.42, 0.1]} />
        <meshStandardMaterial color={ACCENT_DARK} metalness={0.5} roughness={0.4} />
      </mesh>
      <RoundedBox args={[0.55, 0.09, 1.7]} radius={0.04} smoothness={3} position={[-2.0, 0.76, 0]} castShadow>
        <meshStandardMaterial color="#14130f" metalness={0.4} roughness={0.45} />
      </RoundedBox>

      {/* front splitter */}
      <mesh position={[2.32, -0.1, 0]} castShadow>
        <boxGeometry args={[0.34, 0.07, 1.7]} />
        <meshStandardMaterial color="#14130f" metalness={0.4} roughness={0.5} />
      </mesh>

      {/* wheels */}
      <Wheel position={[1.45, -0.05, 0.92]} />
      <Wheel position={[1.45, -0.05, -0.92]} />
      <Wheel position={[-1.45, -0.05, 0.92]} />
      <Wheel position={[-1.45, -0.05, -0.92]} />
    </group>
  );
}

export default function PartScene() {
  const [inView, setInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Stop the perpetual auto-rotate render loop once the hero scrolls away.
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="h-full w-full">
      <Canvas
        camera={{ position: [5.6, 3.1, 6.6], fov: 38 }}
        dpr={[1, 1.75]}
        frameloop={inView ? "always" : "never"}
        gl={{ antialias: true, alpha: true }}
        shadows
      >
        <ambientLight intensity={1.25} />
        <directionalLight
          castShadow
          position={[5, 8, 5]}
          intensity={3.4}
          color="#fff5e8"
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-5, 3, -4]} intensity={5} color="#ffe9b0" />
        <spotLight position={[2, 6, -5]} angle={0.5} penumbra={0.8} intensity={3.5} color="#ffffff" />
        <PresentationControls
          global
          cursor
          speed={1.1}
          zoom={0.9}
          polar={[-0.2, 0.35]}
          azimuth={[-0.8, 0.8]}
        >
          <SportsCar />
        </PresentationControls>
        <mesh position={[0, -0.62, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[10, 10]} />
          <shadowMaterial transparent opacity={0.18} />
        </mesh>
      </Canvas>
    </div>
  );
}
