import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, Stars, TorusKnot, Icosahedron, Box, MeshDistortMaterial, Sphere, Torus } from '@react-three/drei';
import * as THREE from 'three';

// Controls the camera movement based on scroll
const ScrollCameraController = () => {
  useFrame(({ camera, mouse }) => {
    const scrollY = window.scrollY;
    // Start at z=5, move deep into negative Z
    const targetZ = 5 - (scrollY * 0.03);
    
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.1);

    // Parallax based on mouse
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.x * 2, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.y * 2, 0.05);
  });
  return null;
};

// Interactive Hero Model: Cyber Core
const HeroCyberCore = () => {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle float
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      
      // Look towards mouse slightly
      const targetX = state.mouse.x * 2;
      const targetY = state.mouse.y * 2;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, 0.1);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY, 0.1);
    }

    // Rings rotation
    if (ring1Ref.current && ring2Ref.current) {
      const speed = hovered ? 2 : 0.5;
      ring1Ref.current.rotation.z += 0.01 * speed;
      ring1Ref.current.rotation.x += 0.02 * speed;
      
      ring2Ref.current.rotation.z -= 0.02 * speed;
      ring2Ref.current.rotation.y += 0.01 * speed;
    }

    // Core pulsing
    if (coreRef.current) {
      const scale = hovered ? 1.2 : 1;
      coreRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);
    }
  });

  return (
    <group 
      ref={groupRef} 
      position={[0, 0, 0]} 
      onPointerOver={() => { document.body.style.cursor = 'pointer'; setHover(true); }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; setHover(false); }}
    >
      {/* Central Distorted Core */}
      <Sphere args={[1.2, 64, 64]} ref={coreRef}>
        <MeshDistortMaterial 
          color={hovered ? "#ec4899" : "#0ea5e9"} 
          distort={0.6} 
          speed={hovered ? 4 : 2} 
          roughness={0.2} 
          metalness={0.8}
        />
      </Sphere>

      {/* Wireframe Outer Shell */}
      <Icosahedron args={[2, 1]}>
        <meshStandardMaterial wireframe color={hovered ? "#f472b6" : "#38bdf8"} transparent opacity={0.3} />
      </Icosahedron>

      {/* Rotating Rings */}
      <Torus args={[2.8, 0.05, 16, 100]} ref={ring1Ref}>
         <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={2} toneMapped={false} />
      </Torus>
      
      <Torus args={[3.5, 0.05, 16, 100]} rotation={[Math.PI / 2, 0, 0]} ref={ring2Ref}>
         <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={2} toneMapped={false} />
      </Torus>

      {/* Particle Cloud around core */}
      <Stars radius={4} depth={0} count={200} factor={2} saturation={0} fade speed={hovered ? 3 : 1} />
    </group>
  );
};

const WarpTunnel = () => {
  const count = 5000; // Increased density
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 8 + Math.random() * 20; // Wider tunnel
      const theta = 2 * Math.PI * Math.random();
      
      pos[i * 3] = r * Math.cos(theta); // x
      pos[i * 3 + 1] = r * Math.sin(theta); // y
      pos[i * 3 + 2] = -Math.random() * 200; // Deep z
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#0ea5e9"
        size={0.08}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
};

const InteractiveShape = ({ position, color, shape }: { position: [number, number, number], color: string, shape: 'torus' | 'box' | 'ico' }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      const speed = hovered ? 3 : 1;
      meshRef.current.rotation.x += 0.01 * speed;
      meshRef.current.rotation.y += 0.02 * speed;
      
      const targetScale = hovered ? 1.5 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <group 
      position={position}
      onPointerOver={() => { document.body.style.cursor = 'pointer'; setHover(true); }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; setHover(false); }}
    >
      {shape === 'torus' && (
        <TorusKnot args={[1, 0.3, 100, 16]} ref={meshRef}>
           <MeshDistortMaterial color={hovered ? "#ffffff" : color} speed={3} distort={0.4} />
        </TorusKnot>
      )}
      {shape === 'box' && (
        <Box args={[1.5, 1.5, 1.5]} ref={meshRef}>
           <meshStandardMaterial color={hovered ? "#ffffff" : color} wireframe />
        </Box>
      )}
      {shape === 'ico' && (
        <Icosahedron args={[1.5, 0]} ref={meshRef}>
           <meshStandardMaterial color={hovered ? "#ffffff" : color} wireframe emissive={color} emissiveIntensity={0.8} />
        </Icosahedron>
      )}
    </group>
  );
};

const GridFloor = () => {
  const ref = useRef<THREE.LineSegments>(null);
  useFrame(({ camera }) => {
    if (ref.current) {
      ref.current.position.z = camera.position.z;
    }
  });

  return (
    <gridHelper 
      args={[100, 50, 0x333333, 0x111111]} 
      rotation={[0, 0, 0]} 
      position={[0, -8, 0]} 
      ref={ref as any}
    />
  );
};

const Background3D: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 w-full h-full bg-black">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} gl={{ antialias: true }} dpr={[1, 1.5]}>
        <color attach="background" args={['#050505']} />
        <fog attach="fog" args={['#000000', 5, 40]} />
        
        {/* @ts-ignore */}
        <ambientLight intensity={1} />
        {/* @ts-ignore */}
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#4f46e5" />
        {/* @ts-ignore */}
        <pointLight position={[-10, -10, -10]} intensity={1.5} color="#ec4899" />
        {/* @ts-ignore */}
        <pointLight position={[0, 0, 0]} intensity={2} distance={5} color="#0ea5e9" />

        <ScrollCameraController />
        
        {/* Scene Elements */}
        <Stars radius={100} depth={50} count={7000} factor={4} saturation={0} fade speed={1} />
        <WarpTunnel />
        <GridFloor />

        {/* Hero Section Model (Z ~ 0) */}
        <HeroCyberCore />
        
        {/* About Area - Z: -15 */}
        <InteractiveShape position={[4, 2, -15]} color="#22d3ee" shape="ico" />
        <InteractiveShape position={[-4, -2, -18]} color="#22d3ee" shape="box" />

        {/* Projects Area - Z: -30 */}
        <InteractiveShape position={[-3, -2, -32]} color="#a855f7" shape="torus" />
        <InteractiveShape position={[5, 3, -35]} color="#a855f7" shape="ico" />
        
        {/* Journey Area - Z: -50 */}
        <InteractiveShape position={[0, 4, -55]} color="#f472b6" shape="box" />
        
        {/* Skills - Z: -70 */}
        <InteractiveShape position={[-4, 0, -75]} color="#22c55e" shape="torus" />
        <InteractiveShape position={[4, -3, -78]} color="#22c55e" shape="box" />

        {/* Contact - Z: -90 */}
        <InteractiveShape position={[0, 0, -95]} color="#eab308" shape="ico" />

      </Canvas>
    </div>
  );
};

export default Background3D;