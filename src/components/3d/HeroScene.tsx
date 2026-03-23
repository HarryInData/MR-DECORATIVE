"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, PresentationControls, ContactShadows } from "@react-three/drei";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";
import gsap from "gsap";

function ChromeCone() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const [targetRotation] = useState(() => new THREE.Vector2());

  // Track mouse for interaction
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates (-1 to 1)
      targetRotation.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetRotation.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [targetRotation]);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Smoothly interpolate rotation towards the mouse target
      gsap.to(meshRef.current.rotation, {
        x: targetRotation.y * 0.5,
        y: targetRotation.x * 0.5,
        duration: 1.5,
        ease: "power2.out",
      });
      // Add slight constant rotation
      meshRef.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <coneGeometry args={[1.5, 3.5, 64]} />
        <meshPhysicalMaterial
          color="#e0e0e0"
          metalness={1}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={2.5}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <div className="w-full h-screen relative">
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-center items-center text-center">
        <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 drop-shadow-2xl">
          Industrial<br/>Elegance
        </h1>
        <p className="mt-6 text-lg text-gray-400 max-w-xl font-light tracking-wide">
          A luxury gallery for premium handicrafts and precise raw materials. By Mr Decorative, Nand Gram.
        </p>
        <div className="mt-12 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-white/70 rounded-full mt-2"></div>
          </div>
        </div>
      </div>
      
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
          <Environment preset="city" />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <PresentationControls
            global
            rotation={[0, 0, 0]}
            polar={[-Math.PI / 4, Math.PI / 4]}
            azimuth={[-Math.PI / 4, Math.PI / 4]}
          >
            <ChromeCone />
          </PresentationControls>
          <ContactShadows position={[0, -2.5, 0]} opacity={0.5} scale={10} blur={2.5} far={4} />
        </Canvas>
      </div>
    </div>
  );
}
