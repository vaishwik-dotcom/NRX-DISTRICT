"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Custom GLSL Volumetric Diagonal Energy Beam & Atmospheric Distortion Shader
 * Strictly uses official NRX.DISTRICT HEX values:
 * Charcoal Black (#111311), Acid Green (#B7F529), Cyber Purple (#6425E8)
 */
const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uIntensity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv;
    vec3 charcoal = vec3(0.0667, 0.0745, 0.0667);   // #111311
    vec3 acidGreen = vec3(0.7176, 0.9608, 0.1608);  // #B7F529
    vec3 cyberPurple = vec3(0.3922, 0.1451, 0.9098); // #6425E8

    // Subtle procedural architectural distortion
    float n = noise(uv * 4.5 + vec2(uTime * 0.08, -uTime * 0.05));
    float n2 = noise(uv * 11.0 - vec2(uTime * 0.12, 0.0));

    // Signature NRX Diagonal Beam (matching Brand PDF Page 1 & Page 10 slash angle)
    float slashCoord = (uv.x - 0.68) + (uv.y - 0.5) * 0.34 - uPointer.x * 0.05;
    float acidBeam = exp(-abs(slashCoord) * 28.0) * (0.55 + 0.35 * n2);
    float razorCore = smoothstep(0.008, 0.0, abs(slashCoord)) * 0.65;

    // Controlled Cyber Purple atmospheric lighting behind right flank
    float purpleField = smoothstep(-0.08, 0.38, slashCoord) * (0.18 + 0.14 * n);
    float pointerGlow = exp(-length(uv - (uPointer * 0.5 + 0.5)) * 4.2) * 0.11;

    vec3 col = charcoal;
    col += cyberPurple * purpleField * uIntensity;
    col += acidGreen * (acidBeam * 0.42 + razorCore * 0.55 + pointerGlow * 0.5) * uIntensity;

    // Subtle dark vignette to preserve charcoal dominance
    float vignette = smoothstep(1.15, 0.25, length(uv - 0.5));
    col = mix(charcoal * 0.85, col, vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function VolumetricShaderPlane({ intensity = 1 }: { intensity?: number }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uIntensity: { value: intensity },
    }),
    [intensity]
  );

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    matRef.current.uniforms.uPointer.value.lerp(state.pointer, 0.06);
  });

  return (
    <mesh position={[0, 0, -4.5]} scale={[22, 14, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * Exact 3D Extruded NRX Architectural Monolith
 * Extrudes the 3 exact geometric shards from the official NRX PDF logo without distortion.
 */
function NrxMonolith3D() {
  const groupRef = useRef<THREE.Group>(null);

  const geometries = useMemo(() => {
    const scale = 0.018;
    const ox = -66 * scale;
    const oy = 50 * scale;

    const makeShard = (pts: [number, number][]) => {
      const shape = new THREE.Shape();
      pts.forEach(([px, py], idx) => {
        const x = px * scale + ox;
        const y = -py * scale + oy;
        if (idx === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      });
      shape.closePath();
      return new THREE.ExtrudeGeometry(shape, {
        depth: 0.22,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 2,
      });
    };

    return [
      makeShard([
        [0, 0],
        [132, 75],
        [132, 100],
        [0, 25],
      ]),
      makeShard([
        [0, 42],
        [102.1, 100],
        [58.1, 100],
        [0, 67],
      ]),
      makeShard([
        [132, 0],
        [132, 58],
        [113, 47.2],
        [113, 26.8],
        [95, 37],
        [81, 29],
      ]),
    ];
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const targetRotY = state.pointer.x * 0.28 + Math.sin(t * 0.35) * 0.08 - 0.18;
    const targetRotX = -state.pointer.y * 0.18 + Math.cos(t * 0.28) * 0.04;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      0.05
    );
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.06;
  });

  return (
    <group ref={groupRef} position={[1.65, 0.05, -0.4]}>
      {geometries.map((geo, idx) => (
        <mesh key={idx} geometry={geo}>
          <meshStandardMaterial
            color="#191C19"
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>
      ))}
      {/* Subtle precision wireframe edge accent */}
      {geometries.map((geo, idx) => (
        <lineSegments key={`edge-${idx}`}>
          <edgesGeometry args={[geo, 22]} />
          <lineBasicMaterial color="#B7F529" transparent opacity={0.32} />
        </lineSegments>
      ))}
    </group>
  );
}

/**
 * Sparse Volumetric Energy Particles & Architectural Floor Grid
 */
function AtmosphericParticles({ count = 90 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    pointsRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.25) * 0.15;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#B7F529"
        size={0.032}
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

export function DistrictCanvas({
  showMonolith = true,
  intensity = 1,
  className = "",
}: {
  showMonolith?: boolean;
  intensity?: number;
  className?: string;
}) {
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    try {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) {
        setCanRenderWebGL(false);
        return;
      }
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setCanRenderWebGL(Boolean(gl));
      setIsMobile(window.innerWidth < 768);
    } catch {
      setCanRenderWebGL(false);
    }
  }, []);

  if (!canRenderWebGL) {
    // Graceful high-design CSS architectural fallback for reduced-motion / non-WebGL devices
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#111311] ${className}`}
      >
        <div className="absolute inset-0 bg-architectural-grid opacity-60" />
        <div className="absolute -right-24 top-0 h-full w-1/2 skew-x-[-16deg] bg-gradient-to-b from-[#6425E8]/20 via-[#6425E8]/8 to-transparent" />
        <div className="absolute right-[32%] top-0 h-full w-[2px] skew-x-[-16deg] bg-[#B7F529]/50 glow-acid-line" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0, 4.6], fov: 42 }}
        gl={{ antialias: !isMobile, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#111311"]} />
        <ambientLight intensity={0.45} />
        <directionalLight
          position={[4, 4, 3]}
          intensity={2.4}
          color="#B7F529"
        />
        <directionalLight
          position={[-4, -2, 2]}
          intensity={1.8}
          color="#6425E8"
        />
        <pointLight position={[1.8, 0.5, 2]} intensity={1.4} color="#F1F0E8" />

        <VolumetricShaderPlane intensity={intensity} />
        {showMonolith && !isMobile && <NrxMonolith3D />}
        <AtmosphericParticles count={isMobile ? 38 : 85} />
        <gridHelper
          args={[26, 26, "#292D29", "#1B1E1B"]}
          position={[0, -2.15, -1]}
        />
      </Canvas>
    </div>
  );
}
