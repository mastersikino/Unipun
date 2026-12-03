import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Stars, Float } from '@react-three/drei';
import * as THREE from 'three';

export function InteractiveGlobe({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<any>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      
      // Dynamic scaling and positioning based on scroll to create the "Aha" moment
      // As user scrolls down, globe becomes larger and moves to background
      const scaleBase = 0.5;
      const scaleAdd = scrollProgress * 3; 
      groupRef.current.scale.setScalar(Math.min(scaleBase + scaleAdd, 5));
      
      groupRef.current.position.y = scrollProgress * -5;
      
      // Move to the right on desktop to avoid covering text, then center on scroll
      groupRef.current.position.x = 5 - (Math.min(scrollProgress * 5, 5));
    }
    
    if (materialRef.current) {
      materialRef.current.distort = 0.1 + (scrollProgress * 0.2);
      materialRef.current.speed = 1.0 + (scrollProgress * 3);
      materialRef.current.opacity = Math.max(0.08 - (scrollProgress * 0.1), 0.01);
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#00D2FF" />
      <directionalLight position={[-10, -10, -5]} intensity={1} color="#0077FF" />
      

      <group ref={groupRef}>
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
          <Sphere args={[1, 64, 64]} position={[0, 0, 0]}>
            <MeshDistortMaterial
              ref={materialRef}
              color="#bae6fd"
              attach="material"
              distort={0.4}
              speed={2}
              roughness={0.2}
              metalness={0.2}
              wireframe={scrollProgress > 0.5}
              transparent={true}
              opacity={0.2}
            />
          </Sphere>
        </Float>

        {/* Orbiting rings or satellites for sophisticated look */}
        <mesh rotation={[Math.PI / 2.5, 0, 0]}>
          <ringGeometry args={[1.5, 1.51, 64]} />
          <meshBasicMaterial color="#0ea5e9" transparent opacity={0.15} side={THREE.DoubleSide} />
        </mesh>
        
        <mesh rotation={[Math.PI / 1.5, Math.PI/4, 0]}>
          <ringGeometry args={[1.8, 1.81, 64]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.1} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </>
  );
}
