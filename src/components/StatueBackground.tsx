/// <reference types="vite/client" />
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Component, type ReactNode, Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const small = window.matchMedia("(max-width: 760px)").matches;
const modelUrl = `${import.meta.env.BASE_URL}models/${small ? "statue-small" : "statue"}.glb`;

/** 0 at the top of the page, 1 at the bottom. */
function scrollProgress() {
  const range = document.documentElement.scrollHeight - window.innerHeight;
  return range > 0 ? THREE.MathUtils.clamp(window.scrollY / range, 0, 1) : 0;
}

function Statue({ mint }: { mint: boolean }) {
  const group = useRef<THREE.Group>(null);
  const invalidate = useThree((state) => state.invalidate);
  const gltf = useLoader(GLTFLoader, modelUrl, (loader) => loader.setMeshoptDecoder(MeshoptDecoder));

  const { material, edges, body, center, size } = useMemo(() => {
    const found: THREE.Mesh[] = [];
    gltf.scene.traverse((object) => {
      if (object instanceof THREE.Mesh) found.push(object);
    });
    // The beard strands are a separate mesh and keep their own dark material.
    const body = found.find((mesh) => mesh.name !== "beard" && mesh.parent?.name !== "beard")!;
    const source = (body.userData.source ??= body.material) as THREE.MeshStandardMaterial;
    const box = new THREE.Box3().setFromObject(gltf.scene);
    const dimensions = box.getSize(new THREE.Vector3());
    const edges = { left: { value: new THREE.Color() }, right: { value: new THREE.Color() } };
    const natural = new THREE.MeshStandardMaterial({
      map: source.map,
      normalMap: source.normalMap,
      metalness: 0,
      roughness: 0.6,
    });
    if (natural.map) natural.map.anisotropy = 8;
    // Natural color in the middle, colored light along the outline.
    body.geometry.computeBoundingBox();
    const bounds = body.geometry.boundingBox!;
    natural.onBeforeCompile = (shader) => {
      const place = (x: number, y: number, z: number) => ({
        value: new THREE.Vector3(x, y, z).sub(box.min).divide(dimensions),
      });
      shader.uniforms.eyeA = place(-0.1194, 0.2109, 0.1689);
      shader.uniforms.eyeB = place(-0.0137, 0.2119, 0.212);
      shader.uniforms.modelSize = { value: dimensions };
      shader.uniforms.boundsMin = { value: bounds.min };
      shader.uniforms.boundsSize = { value: bounds.getSize(new THREE.Vector3()) };
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nuniform vec3 boundsMin;\nuniform vec3 boundsSize;\nvarying vec3 vPlace;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvPlace = (position - boundsMin) / boundsSize;");
      shader.uniforms.edgeLeft = edges.left;
      shader.uniforms.edgeRight = edges.right;
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nuniform vec3 edgeLeft;\nuniform vec3 edgeRight;\nuniform vec3 eyeA;\nuniform vec3 eyeB;\nuniform vec3 modelSize;\nvarying vec3 vPlace;")
        .replace(
          "#include <normal_fragment_maps>",
          `#include <normal_fragment_maps>
          // Skin is the warm part of the picture. It stays smooth, while cloth and hair keep their detail.
          float skin = smoothstep(0.45, 0.65, (diffuseColor.r - diffuseColor.b) / max(diffuseColor.r, 0.004));
          normal = normalize(mix(normal, nonPerturbedNormal, skin * 0.85));`,
        )
        .replace(
          "#include <opaque_fragment>",
          `vec3 edgeNormal = normalize(vNormal);
          float edge = pow(1.0 - clamp(abs(dot(edgeNormal, normalize(vViewPosition))), 0.0, 1.0), 3.2);
          // The front of the face keeps its own color, so the edge light never tints the eyes.
          float face = smoothstep(0.5, 0.56, vPlace.y) * (1.0 - smoothstep(0.83, 0.9, vPlace.y)) * smoothstep(0.55, 0.66, vPlace.z);
          edge *= (1.0 - face) * (1.0 - skin * 0.85);
          outgoingLight = mix(outgoingLight, diffuseColor.rgb * 1.1, face * 0.3);
          // Eyes and skin take the brightness of the colored lights but not their color.
          float eyeDistance = min(distance(vPlace * modelSize, eyeA * modelSize), distance(vPlace * modelSize, eyeB * modelSize));
          float eye = 1.0 - smoothstep(0.024, 0.034, eyeDistance);
          vec3 weight = vec3(0.3, 0.59, 0.11);
          float light = dot(outgoingLight, weight) / max(dot(diffuseColor.rgb, weight), 0.004);
          vec3 plain = diffuseColor.rgb * mix(light, clamp(light, 0.5, 1.15), eye);
          outgoingLight = mix(outgoingLight, plain, max(eye, skin * 0.65));
          outgoingLight = mix(outgoingLight, mix(edgeLeft, edgeRight, smoothstep(-0.35, 0.35, edgeNormal.x)), edge * 0.8);
          #include <opaque_fragment>`,
        );
    };
    return {
      material: natural,
      edges,
      body,
      center: box.getCenter(new THREE.Vector3()),
      size: Math.max(dimensions.x, dimensions.y),
    };
  }, [gltf]);

  useEffect(() => {
    edges.left.value.set(mint ? "#3fe0a8" : "#7a68ff");
    edges.right.value.set(mint ? "#b8ff9e" : "#3fe6d4");
    body.material = material;
    invalidate();
  }, [body, edges, invalidate, material, mint]);

  useEffect(() => {
    // Only draw when the page moves. The statue stays still for reduced motion.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (group.current) group.current.rotation.y = reduced.matches ? 0 : scrollProgress() * Math.PI * 2;
    const redraw = () => invalidate();
    const observer = new ResizeObserver(redraw);
    observer.observe(document.body);
    window.addEventListener("scroll", redraw, { passive: true });
    reduced.addEventListener("change", redraw);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", redraw);
      reduced.removeEventListener("change", redraw);
    };
  }, [invalidate]);

  useFrame((_, delta) => {
    if (!group.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = reduced ? 0 : scrollProgress() * Math.PI * 2;
    const next = THREE.MathUtils.damp(group.current.rotation.y, target, 9, Math.min(delta, 0.05));
    const settled = reduced || Math.abs(target - next) < 0.001;
    group.current.rotation.y = settled ? target : next;
    if (!settled) invalidate();
  });

  return (
    <group ref={group} scale={1 / size}>
      <primitive object={gltf.scene} position={[-center.x, -center.y, -center.z]} />
    </group>
  );
}

/** The page works without 3D, so a failed load just leaves the background plain. */
class IgnoreErrors extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function StatueBackground({ mint }: { mint: boolean }) {
  const wrapper = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Bright beside the introduction and contact card, faint behind the text between them.
    const fade = () => {
      if (!wrapper.current) return;
      const view = window.innerHeight;
      const left = document.documentElement.scrollHeight - view - window.scrollY;
      const nearest = Math.min(window.scrollY, left);
      const amount = THREE.MathUtils.smoothstep(nearest, view * 0.1, view * 0.6);
      wrapper.current.style.setProperty("--away", amount.toFixed(3));
    };
    fade();
    window.addEventListener("scroll", fade, { passive: true });
    window.addEventListener("resize", fade);
    return () => {
      window.removeEventListener("scroll", fade);
      window.removeEventListener("resize", fade);
    };
  }, []);

  return (
    <div className="statue-background" ref={wrapper} aria-hidden="true">
      <IgnoreErrors>
        <Canvas
          frameloop="demand"
          camera={{ position: [0, 0, 2.25], fov: 28, near: 0.1, far: 10 }}
          dpr={[1, small ? 1.5 : 1.7]}
          gl={{ antialias: true, alpha: true }}
        >
          <hemisphereLight args={["#fff8f2", "#4a4160", 1.7]} />
          <directionalLight position={[-2, 2.4, 4]} intensity={1.9} color="#fff3e8" />
          <directionalLight position={[5, 1, -2]} intensity={2.6} color={mint ? "#b8ff9e" : "#4fe8d8"} />
          <directionalLight position={[-5, 2, -2]} intensity={2.4} color={mint ? "#3fe0a8" : "#7a6cff"} />
          <Suspense fallback={null}>
            <Statue mint={mint} />
          </Suspense>
        </Canvas>
      </IgnoreErrors>
    </div>
  );
}
