import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Float } from '@react-three/drei';
import * as THREE from 'three';

// Subcomponent: The Quantum Core Mesh that tracks cursor and scroll actions
function QuantumCore() {
  const meshRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);
  
  const [scrollOffset, setScrollOffset] = useState(0);

  // Track window scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrollOffset(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // WebGL Animation loop for frame-by-frame mouse tracking & kinetic inertia
  useFrame((state) => {
    if (!meshRef.current || !coreRef.current || !ringRef1.current || !ringRef2.current) return;

    // 1. Mouse coordinate tracking (mapped from [-1, 1] to radian offsets)
    const targetX = state.pointer.y * 0.4;
    const targetY = state.pointer.x * 0.4;

    // Smooth inertia physics interpolation
    meshRef.current.rotation.x += (targetX - meshRef.current.rotation.x) * 0.08;
    meshRef.current.rotation.y += (targetY - meshRef.current.rotation.y) * 0.08;

    // 2. Scroll interaction mapping
    // Rotate faster and scale slightly depending on scroll depth
    const scrollFactor = Math.min(scrollOffset / 800, 1.5);
    const scale = 1 + scrollFactor * 0.25;
    meshRef.current.scale.set(scale, scale, scale);

    // Constant planetary rotations with variable scroll modifications
    const time = state.clock.getElapsedTime();
    coreRef.current.rotation.z = time * 0.15 + (scrollFactor * 2);
    
    // Orbital rings rotating in opposite directions
    ringRef1.current.rotation.x = time * 0.5 + (scrollFactor * 1.5);
    ringRef1.current.rotation.y = time * 0.3;

    ringRef2.current.rotation.y = -time * 0.6 - (scrollFactor * 2);
    ringRef2.current.rotation.z = time * 0.4;
  });

  return (
    <group ref={meshRef}>
      {/* 1. Core Energy Sphere */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.1, 2]} />
        <meshStandardMaterial
          color="#00f3ff"
          emissive="#005577"
          roughness={0.15}
          metalness={0.9}
          wireframe={false}
          flatShading={true}
        />
      </mesh>

      {/* 2. Outer Core Grid Lattice */}
      <mesh>
        <icosahedronGeometry args={[1.12, 1]} />
        <meshBasicMaterial
          color="#00f3ff"
          wireframe={true}
          transparent={true}
          opacity={0.3}
        />
      </mesh>

      {/* 3. Horizontal Cyber Orbital Ring */}
      <mesh ref={ringRef1} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.8, 0.04, 16, 100]} />
        <meshStandardMaterial
          color="#ff00a0"
          emissive="#440022"
          roughness={0.3}
          metalness={0.9}
        />
      </mesh>

      {/* 4. Vertical Cyber Orbital Ring */}
      <mesh ref={ringRef2} rotation={[-Math.PI / 4, Math.PI / 3, 0]}>
        <torusGeometry args={[2.2, 0.03, 16, 100]} />
        <meshStandardMaterial
          color="#00f3ff"
          emissive="#002233"
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* 5. Delicate Inner Nucleus Dot */}
      <mesh scale={[0.15, 0.15, 0.15]}>
        <sphereGeometry />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

export default function InteractiveStage() {
  const [hasWebGL, setHasWebGL] = useState(true);

  // Check for WebGL capability on component mount
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = !!(window.WebGLRenderingContext && 
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
      setHasWebGL(gl);
    } catch {
      setHasWebGL(false);
    }
  }, []);

  if (!hasWebGL) {
    // Elegant fallback layout if browser does not support WebGL or during server-side compilation
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 border border-white/5 bg-black/40 rounded-2xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-radial-gradient from-[var(--color-accent)]/10 to-transparent opacity-80" />
        <div className="relative z-10 text-center space-y-4">
          <div className="w-16 h-16 rounded-full border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/5 flex items-center justify-center mx-auto animate-pulse">
            <span className="font-mono text-xs text-[var(--color-accent)]">NEXUS</span>
          </div>
          <div>
            <p className="font-mono text-[9px] text-slate-500 uppercase tracking-widest">AESTHETIC PORTAL</p>
            <p className="font-sans font-bold text-sm text-[var(--text-primary)] mt-1">Quantum Core Intercept</p>
          </div>
          <p className="font-mono text-[10px] text-slate-400 max-w-xs mx-auto">
            WebGL context offline. Simulation executing fallback graphic streams.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-[350px] sm:h-[450px] relative rounded-2xl overflow-hidden glass-panel border-white/10 shadow-2xl bg-[#030611]/60">
      {/* Decorative top coordinate frames */}
      <div className="absolute top-0 left-0 w-full py-2.5 px-4 z-10 bg-black/40 border-b border-white/5 flex items-center justify-between font-mono text-[9px] text-slate-400">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          SYSTEM_MODEL: 3D_RESONANCE
        </span>
        <span className="text-[var(--color-accent)]">SYS_ACTIVE_LOCK</span>
      </div>

      {/* Cybernetic overlay indicators in corners */}
      <div className="absolute bottom-3 left-4 z-10 font-mono text-[8px] text-slate-500/80 pointer-events-none flex flex-col">
        <span>COORDINATES: INERTIA_DRIVE</span>
        <span>LATENCY: CALIBRATING...</span>
      </div>

      <div className="absolute bottom-3 right-4 z-10 font-mono text-[8px] text-slate-500/80 pointer-events-none text-right">
        <span>RENDER_PASS: UNIFIED</span>
      </div>

      {/* R3F Canvas component */}
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={0.4} />
        
        {/* Soft cyan direct lighting from top-left */}
        <pointLight position={[-10, 10, 10]} intensity={1.5} color="#00f3ff" />
        
        {/* Soft purple counter-light from bottom-right */}
        <pointLight position={[10, -10, -10]} intensity={2.0} color="#ff00a0" />
        
        {/* Dynamic spot light focused on core */}
        <spotLight
          position={[0, 5, 10]}
          angle={0.3}
          penumbra={1}
          intensity={2}
          color="#ffffff"
          castShadow
        />

        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
          <QuantumCore />
        </Float>

        {/* Orbit space environment - floating space dust particles */}
        <Stars 
          radius={50} 
          depth={25} 
          count={150} 
          factor={3} 
          saturation={0.5} 
          fade 
          speed={1.0} 
        />

        {/* Prevent mouse drag from interrupting scroll but allow gentle manual orbit */}
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
}
