import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedSphere = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.x = t * 0.1;
      meshRef.current.rotation.y = t * 0.2;
    }
  });

  return (
    <Sphere args={[1, 100, 200]} scale={2.4} ref={meshRef}>
      <MeshDistortMaterial
        color="#3b82f6" // Blue-500
        attach="material"
        distort={0.4}
        speed={1.5}
        roughness={0.2}
        transparent
        opacity={0.15}
        wireframe
      />
    </Sphere>
  );
};

const SceneEffects = () => {
  useFrame(({ camera }) => {
    const scrollY = window.scrollY;
    // Move camera based on scroll to create parallax/depth effect
    // As user scrolls down, camera moves down and slightly back
    camera.position.y = -scrollY * 0.002;
    camera.position.z = 5 + (scrollY * 0.005);
  });
  return null;
};

const HeroCanvas: React.FC = () => {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Calculate opacity: 1 at top (0 scroll), fading to 0 by the time we scroll 1 viewport height
      const newOpacity = Math.max(0, 1 - (scrollY / windowHeight));
      setOpacity(newOpacity);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div 
      className="absolute inset-0 -z-10 w-full h-full overflow-hidden pointer-events-none sticky top-0"
      style={{ opacity, willChange: 'opacity' }}
    >
      <Canvas camera={{ position: [0, 0, 5] }} dpr={[1, 2]}>
        {/* @ts-ignore */}
        <ambientLight intensity={0.5} />
        {/* @ts-ignore */}
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <AnimatedSphere />
        <SceneEffects />
      </Canvas>
    </div>
  );
};

export default HeroCanvas;