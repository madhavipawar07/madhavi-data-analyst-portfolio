
import React from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, RoundedBox } from "@react-three/drei";

function Laptop() {
  return (
    <group position={[0, -0.5, 0]} rotation={[-0.12, 0.12, 0]}>
      {/* Laptop base */}
      <RoundedBox
        args={[3.8, 0.16, 2.5]}
        radius={0.08}
        smoothness={4}
        position={[0, -0.08, 0.9]}
      >
        <meshStandardMaterial color="#243b59" metalness={0.8} roughness={0.25} />
      </RoundedBox>

      {/* Keyboard */}
      <mesh position={[0, 0.015, 0.9]}>
        <boxGeometry args={[2.9, 0.025, 1.45]} />
        <meshStandardMaterial color="#10243d" />
      </mesh>

      {/* Laptop screen frame */}
      <RoundedBox
        args={[3.65, 2.35, 0.13]}
        radius={0.08}
        smoothness={4}
        position={[0, 1.12, -0.25]}
        rotation={[-0.12, 0, 0]}
      >
        <meshStandardMaterial color="#344d6c" metalness={0.7} roughness={0.2} />
      </RoundedBox>

      {/* Screen */}
      <mesh position={[0, 1.12, -0.17]} rotation={[-0.12, 0, 0]}>
        <planeGeometry args={[3.42, 2.12]} />
        <meshBasicMaterial color="#07172b" />
      </mesh>

      {/* Dashboard title */}
      <mesh position={[-1.05, 1.85, -0.145]}>
        <boxGeometry args={[1.1, 0.07, 0.01]} />
        <meshBasicMaterial color="#41d9ff" />
      </mesh>

      {/* Dashboard chart bars */}
      {Array.from({ length: 7 }).map((_, i) => (
        <mesh
          key={i}
          position={[-1.15 + i * 0.34, 0.85 + (i % 3) * 0.16, -0.14]}
        >
          <boxGeometry args={[0.18, 0.45 + (i % 3) * 0.3, 0.02]} />
          <meshBasicMaterial color="#20c9e8" />
        </mesh>
      ))}

      {/* Dashboard cards */}
      {[-1.1, 0, 1.1].map((x, i) => (
        <mesh key={i} position={[x, 1.55, -0.14]}>
          <boxGeometry args={[0.85, 0.35, 0.02]} />
          <meshBasicMaterial color="#123858" />
        </mesh>
      ))}

      {/* Screen bottom chart line */}
      <mesh position={[0.65, 0.55, -0.14]}>
        <boxGeometry args={[1.25, 0.035, 0.02]} />
        <meshBasicMaterial color="#91eaff" />
      </mesh>
    </group>
  );
}

function FloatingObjects() {
  return (
    <>
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.7}>
        <mesh position={[-2.5, 1.2, 0]}>
          <boxGeometry args={[0.65, 0.65, 0.12]} />
          <meshStandardMaterial
            color="#19c8e8"
            emissive="#087d9b"
            emissiveIntensity={0.5}
          />
        </mesh>
      </Float>

      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh position={[2.4, 1.5, -0.5]}>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshStandardMaterial
            color="#8bdfff"
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.6}>
        <mesh position={[2.5, -0.5, 0.5]}>
          <torusGeometry args={[0.35, 0.09, 16, 48]} />
          <meshStandardMaterial
            color="#20c9e8"
            emissive="#087d9b"
            emissiveIntensity={0.5}
          />
        </mesh>
      </Float>

      <Float speed={1.4} floatIntensity={0.6}>
        <mesh position={[-2.3, -0.6, -0.4]}>
          <octahedronGeometry args={[0.35]} />
          <meshStandardMaterial color="#8bdfff" metalness={0.6} />
        </mesh>
      </Float>
    </>
  );
}

export default function AnalyticsScene() {
  return (
    <div className="scene-canvas">
      <Canvas camera={{ position: [0, 2.5, 7], fov: 42 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[4, 5, 5]} intensity={2} />
        <pointLight position={[-4, 2, 3]} intensity={2} color="#20c9e8" />

        <Laptop />
        <FloatingObjects />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}
