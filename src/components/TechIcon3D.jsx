import { Environment, Float, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";

import useInView from "./useInView";

// Loads inside the Canvas so that only the model suspends, not the Canvas itself
const TechIcon = ({ model }) => {
  const scene = useGLTF(model.modelPath);

  useEffect(() => {
    if (model.name === "Three.js") {
      scene.scene.traverse((child) => {
        if (child.isMesh) {
          if (child.name === "Object_5") {
            child.material = new THREE.MeshStandardMaterial({ color: "white" });
          }
        }
      });
    }
  }, [scene, model.name]);

  return (
    <group scale={model.scale} rotation={model.rotation}>
      <primitive object={scene.scene} />
    </group>
  );
};

const TechIcon3D = ({ model }) => {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <div ref={ref} className="w-full h-full">
      <Canvas frameloop={inView ? "always" : "never"}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <spotLight
          position={[10, 15, 10]}
          angle={0.3}
          penumbra={1}
          intensity={2}
        />
        <Suspense fallback={null}>
          <Environment preset="city" />
        </Suspense>

        <Float speed={5.5} rotationIntensity={0.5} floatIntensity={0.9}>
          <Suspense fallback={null}>
            <TechIcon model={model} />
          </Suspense>
        </Float>

        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
};

export default TechIcon3D;
