"use client";

import { memo, Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerformanceMonitor, RoundedBox } from "@react-three/drei";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { ThreeMFLoader } from "three/examples/jsm/loaders/3MFLoader.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Box3, Mesh, MeshStandardMaterial, Vector3 } from "three";
import type { Object3D } from "three";

const ACCENT = "#FFD100";

export type PreviewInfo = {
  format: string;
  previewable: boolean;
  dims: [number, number, number] | null;
  /** Estimated weight in grams (computed from geometry) */
  weight: number | null;
  /** Volume in cm³ */
  volume: number | null;
};

type Model = {
  object: Object3D;
  fitScale: number;
  baseRotation: [number, number, number];
};

function accentMaterial() {
  return new MeshStandardMaterial({ color: ACCENT, metalness: 0.3, roughness: 0.55 });
}

function applyAccent(object: Object3D) {
  object.traverse((child) => {
    if (child instanceof Mesh) child.material = accentMaterial();
  });
}

function disposeObject(object: Object3D) {
  object.traverse((child) => {
    if (child instanceof Mesh) {
      child.geometry?.dispose?.();
      const material = child.material;
      if (Array.isArray(material)) material.forEach((m) => m.dispose?.());
      else material?.dispose?.();
    }
  });
}

/** Compute the bounding-box volume of a Three.js mesh in cm³. */
function computeBoundingBoxVolume(mesh: Mesh): number {
  const box = new Box3().setFromObject(mesh);
  const size = box.getSize(new Vector3());
  return (size.x * size.y * size.z) / 1000; // mm³ → cm³
}

/** Rough weight estimate: bounding-box volume × 0.35 fill density × 1.24 g/cm³ (PLA density).
 *  This is a conservative overestimate since actual geometry is always ≤ bounding box.
 *  A 10-30% discount accounts for the gap. */
const ESTIMATED_FILL_DENSITY = 0.35;
const MATERIAL_DENSITY_PLA = 1.24; // g/cm³

export function estimateWeight(volumeCm3: number): number {
  return +(volumeCm3 * ESTIMATED_FILL_DENSITY * MATERIAL_DENSITY_PLA * 0.8).toFixed(1);
}

async function loadModel(file: File): Promise<{ model: Model | null; volume: number | null }> {
  const name = file.name.toLowerCase();
  const buffer = await file.arrayBuffer();

  let object: Object3D | null = null;
  let baseRotation: [number, number, number] = [0, 0, 0];

  if (name.endsWith(".stl")) {
    let geometry = new STLLoader().parse(buffer);
    // Index/weld vertices so the GPU processes far fewer of them, then smooth.
    try {
      geometry = mergeVertices(geometry);
    } catch {
      /* keep original geometry if welding fails */
    }
    geometry.computeVertexNormals();
    object = new Mesh(geometry, accentMaterial());
    baseRotation = [-Math.PI / 2, 0, 0]; // STL is usually Z-up
  } else if (name.endsWith(".obj")) {
    object = new OBJLoader().parse(new TextDecoder().decode(buffer));
    applyAccent(object);
  } else if (name.endsWith(".3mf")) {
    object = new ThreeMFLoader().parse(buffer);
    applyAccent(object);
    baseRotation = [-Math.PI / 2, 0, 0];
  } else {
    return { model: null, volume: null }; // STEP/STP cannot be parsed in the browser
  }

  const box = new Box3().setFromObject(object);
  const size = box.getSize(new Vector3());
  const center = box.getCenter(new Vector3());
  object.position.sub(center);
  const maxDim = Math.max(size.x, size.y, size.z) || 1;

  // Compute bounding-box volume for weight estimation
  let volume = 0;
  object.traverse((child) => {
    if (child instanceof Mesh) {
      volume += computeBoundingBoxVolume(child);
    }
  });

  return { model: { object, fitScale: 2.6 / maxDim, baseRotation }, volume };
}

function SamplePart({ color }: { color: string }) {
  return (
    <group rotation={[0.25, 0.5, 0]}>
      <RoundedBox args={[2, 1.1, 1.5]} radius={0.18} smoothness={4}>
        <meshStandardMaterial color={color} metalness={0.3} roughness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0.75, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.5, 40]} />
        <meshStandardMaterial color="#14130f" metalness={0.4} roughness={0.4} />
      </mesh>
    </group>
  );
}

/**
 * Scene contents, isolated and memoized so OrbitControls/lights/material updates
 * don't re-instantiate when the parent (e.g. the quote form) re-renders.
 */
const PreviewScene = memo(function PreviewScene({
  model,
  color,
}: {
  model: Model | null;
  color: string;
}) {
  return (
    <>
      <hemisphereLight intensity={0.9} color="#ffffff" groundColor="#3a3a3a" />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={2.2} color="#fff5e8" />
      <directionalLight position={[-5, 2, -4]} intensity={1.0} color="#ffe9b0" />

      <Suspense fallback={null}>
        {model ? (
          <group rotation={model.baseRotation} scale={model.fitScale}>
            <primitive object={model.object} />
          </group>
        ) : (
          <SamplePart color={color} />
        )}
      </Suspense>

      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        autoRotate
        autoRotateSpeed={0.8}
        minDistance={2}
        maxDistance={14}
      />
    </>
  );
});

function PartPreview({
  file,
  color = ACCENT,
  onInfo,
}: {
  file: File | null;
  color?: string;
  onInfo?: (info: PreviewInfo) => void;
}) {
  const [model, setModel] = useState<Model | null>(null);
  const [dpr, setDpr] = useState(1.5);
  const [inView, setInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastObject = useRef<Object3D | null>(null);

  // Pause the render loop entirely while the canvas is scrolled off-screen.
  // autoRotate keeps the GPU busy otherwise — this reclaims it (and battery).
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

  useEffect(() => {
    let cancelled = false;

    if (lastObject.current) {
      disposeObject(lastObject.current);
      lastObject.current = null;
    }
    setModel(null);

    if (!file) return;
    const ext = (file.name.split(".").pop() ?? "").toUpperCase();

    loadModel(file)
      .then((result) => {
        if (cancelled) {
          if (result?.model) disposeObject(result.model.object);
          return;
        }
        if (result?.model) {
          lastObject.current = result.model.object;
          setModel(result.model);
          const box = new Box3().setFromObject(result.model.object);
          const size = box.getSize(new Vector3());
          const vol = result.volume ?? 0;
          const wt = estimateWeight(vol);
          onInfo?.({
            format: ext,
            previewable: true,
            dims: [size.x, size.y, size.z],
            volume: vol,
            weight: wt,
          });
        } else {
          onInfo?.({ format: ext, previewable: false, dims: null, volume: null, weight: null });
        }
      })
      .catch(() => {
        if (!cancelled) onInfo?.({ format: ext, previewable: false, dims: null, volume: null, weight: null });
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file]);

  // Release GPU memory for the loaded model when the preview unmounts.
  useEffect(() => {
    return () => {
      if (lastObject.current) {
        disposeObject(lastObject.current);
        lastObject.current = null;
      }
    };
  }, []);

  // Recolour the loaded model whenever the chosen colour changes (mutate in place
  // — no new geometry/material, no React re-render of the scene graph).
  useEffect(() => {
    const object = lastObject.current;
    if (!object) return;
    object.traverse((child) => {
      if (child instanceof Mesh) {
        const material = child.material;
        if (Array.isArray(material)) {
          material.forEach((m) => (m as MeshStandardMaterial).color?.set(color));
        } else {
          (material as MeshStandardMaterial).color?.set(color);
        }
      }
    });
  }, [color, model]);

  return (
    <div ref={containerRef} className="h-full w-full">
      <Canvas
        camera={{ position: [3, 2.2, 3.8], fov: 42 }}
        dpr={dpr}
        frameloop={inView ? "always" : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        {/* Auto-lower resolution if the frame rate drops, restore when it recovers. */}
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
        <PreviewScene model={model} color={color} />
      </Canvas>
    </div>
  );
}

// Memoized: stable `file`/`color`/`onInfo` props mean parent re-renders
// (typing notes, changing quantity) no longer reach the WebGL canvas.
export default memo(PartPreview);
