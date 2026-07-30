import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";

function ParticleField() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(900);

    for (let index = 0; index < values.length; index += 3) {
      const radius = 4 + Math.random() * 7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      values[index] = radius * Math.sin(phi) * Math.cos(theta);
      values[index + 1] = radius * Math.sin(phi) * Math.sin(theta);
      values[index + 2] = radius * Math.cos(phi);
    }

    return values;
  }, []);

  useFrame((_, delta) => {
    if (!points.current) return;
    points.current.rotation.y += delta * 0.012;
    points.current.rotation.x -= delta * 0.004;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#8f8cff"
        size={0.028}
        sizeAttenuation
        transparent
        opacity={0.72}
      />
    </points>
  );
}

function Satellite({
  position,
  color,
  speed,
  scale = 1,
}: {
  position: [number, number, number];
  color: string;
  speed: number;
  scale?: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const time = clock.getElapsedTime() * speed;
    mesh.current.position.y = position[1] + Math.sin(time) * 0.18;
    mesh.current.rotation.x += 0.006 * speed;
    mesh.current.rotation.y += 0.008 * speed;
  });

  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <octahedronGeometry args={[0.24, 0]} />
      <meshStandardMaterial color={color} roughness={0.18} metalness={0.65} />
    </mesh>
  );
}

function InteractiveCore() {
  const group = useRef<THREE.Group>(null);
  const knot = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const [energized, setEnergized] = useState(false);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock, pointer }, delta) => {
    if (!group.current || !knot.current || !shell.current) return;

    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      pointer.x * 0.45,
      0.035,
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -pointer.y * 0.28,
      0.035,
    );

    knot.current.rotation.x += delta * (energized ? 0.34 : 0.16);
    knot.current.rotation.y += delta * (energized ? 0.46 : 0.24);
    shell.current.rotation.y -= delta * 0.09;
    shell.current.rotation.z += delta * 0.035;

    const pulse = 1 + Math.sin(clock.getElapsedTime() * 2.2) * 0.025;
    group.current.scale.setScalar((hovered ? 1.07 : 1) * pulse);
  });

  return (
    <group
      ref={group}
      onPointerEnter={() => {
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerLeave={() => {
        setHovered(false);
        document.body.style.cursor = "";
      }}
      onClick={() => setEnergized((current) => !current)}
    >
      <mesh ref={shell} scale={2.08}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial
          color={energized ? "#9cffd9" : "#7672ff"}
          wireframe
          transparent
          opacity={0.16}
        />
      </mesh>

      <mesh ref={knot}>
        <torusKnotGeometry args={[1.16, 0.34, 180, 24]} />
        <meshPhysicalMaterial
          color={energized ? "#8dffcf" : "#786fff"}
          emissive={energized ? "#0f7a59" : "#271d74"}
          emissiveIntensity={energized ? 1.8 : 0.72}
          metalness={0.62}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.12}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0.18, 0]} scale={2.62}>
        <torusGeometry args={[1, 0.012, 12, 180]} />
        <meshBasicMaterial color="#b8b6ff" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[0.38, Math.PI / 2, 0.7]} scale={3.15}>
        <torusGeometry args={[1, 0.009, 12, 180]} />
        <meshBasicMaterial color="#80ffd2" transparent opacity={0.38} />
      </mesh>

      <Satellite position={[2.55, 0.15, 0.2]} color="#9bffda" speed={1.15} />
      <Satellite position={[-2.3, -0.9, 0.6]} color="#ffbc7d" speed={0.82} scale={0.72} />
      <Satellite position={[0.65, 2.75, -0.3]} color="#c5c2ff" speed={1.32} scale={0.58} />
    </group>
  );
}

function SceneContents() {
  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 5, 6]} intensity={3.2} color="#d8d7ff" />
      <pointLight position={[-4, -2, 3]} intensity={45} color="#5f55ff" distance={12} />
      <pointLight position={[4, 1, 2]} intensity={36} color="#5affc8" distance={10} />
      <ParticleField />
      <InteractiveCore />
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8.2], fov: 42 }}
      dpr={[1, 1.7]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      fallback={<div className="scene-fallback">3D portfolio visual</div>}
    >
      <SceneContents />
    </Canvas>
  );
}
