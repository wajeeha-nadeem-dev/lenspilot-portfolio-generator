import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Ring, Stars, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useRef } from 'react';

// ============================================
// 3D GEOMETRY - SPHERE + 12 RINGS (NO CUBES)
// ============================================
function GeometryWithRings() {
  const groupRef = useRef();
  const sphereRef = useRef();
  const ringRefs = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.03;
      groupRef.current.rotation.x = Math.sin(t * 0.01) * 0.02;
    }

    if (sphereRef.current) {
      sphereRef.current.position.y = Math.sin(t * 0.2) * 0.15;
    }

    // 12 Rings Animation
    ringRefs.current.forEach((ring, i) => {
      if (ring) {
        ring.rotation.y += 0.002 * (i + 1);
        ring.rotation.x = Math.sin(t * 0.1 + i * 0.3) * 0.1;
        const pulse = 1 + Math.sin(t * 0.15 + i * 0.2) * 0.03;
        ring.scale.set(pulse, pulse, pulse);
      }
    });
  });

  const colors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#f472b6', '#34d399', '#f59e0b', '#ec4899', '#6366f1', '#3b82f6', '#8b5cf6', '#06b6d4', '#f472b6'];

  return (
    <group ref={groupRef}>
      {/* Main Sphere */}
      <Float speed={0.3} rotationIntensity={0.05} floatIntensity={0.1}>
        <Sphere ref={sphereRef} args={[0.5, 48, 48]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#3b82f6"
            metalness={0.7}
            roughness={0.1}
            emissive="#3b82f6"
            emissiveIntensity={0.2}
            transparent
            opacity={0.9}
          />
        </Sphere>
      </Float>

      {/* Inner Glow */}
      <Sphere args={[0.2, 24, 24]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#ffffff"
          metalness={0}
          roughness={0}
          emissive="#ffffff"
          emissiveIntensity={0.8}
          transparent
          opacity={0.2}
        />
      </Sphere>

      {/* 12 Rotating Rings */}
      {[...Array(12)].map((_, i) => {
        const radius = 0.6 + i * 0.2;
        return (
          <Ring
            key={i}
            ref={(el) => (ringRefs.current[i] = el)}
            args={[radius, radius + 0.02, 64]}
            rotation={[0.3 + i * 0.05, 0.5 + i * 0.03, 0]}
            position={[0, 0, 0]}
          >
            <meshStandardMaterial
              color={colors[i % colors.length]}
              metalness={0.8}
              roughness={0.1}
              emissive={colors[i % colors.length]}
              emissiveIntensity={0.1 + i * 0.02}
              transparent
              opacity={0.4 - i * 0.02}
              side={THREE.DoubleSide}
            />
          </Ring>
        );
      })}

      {/* Stars - Minimal */}
      <Stars radius={8} depth={30} count={500} factor={3} saturation={0} fade />
    </group>
  );
}

// ============================================
// 3D SCENE
// ============================================
function ThreeScene() {
  return (
    <Canvas camera={{ position: [0, 0, 4.5], fov: 55 }}>
      <ambientLight intensity={0.15} />
      <pointLight position={[3, 3, 3]} intensity={0.6} color="#3b82f6" />
      <pointLight position={[-3, -3, 3]} intensity={0.4} color="#8b5cf6" />
      
      <GeometryWithRings />
      
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.1}
        enableDamping
        dampingFactor={0.05}
      />
    </Canvas>
  );
}

// ============================================
// MAIN WELCOME SCREEN
// ============================================
function WelcomeScreen({ onStart }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#f5efe8] text-[#221d1a]">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_left,_rgba(179,125,90,0.10),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(93,123,109,0.10),_transparent_22%)]" />
      <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(245,239,232,0.1),rgba(245,239,232,0.8))]" />

      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-20 mx-auto max-w-6xl px-4 pt-6 md:px-6"
      >
        <div className="flex items-center justify-between rounded-full border border-[#dfd0c1] bg-[rgba(255,255,255,0.7)] px-4 py-3 shadow-sm backdrop-blur-xl md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#272321] text-[#f6f1ea] font-bold shadow-[0_12px_25px_rgba(39,35,33,0.15)]">
              L
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#7c6457]">LensPilot</p>
              <p className="text-xs text-[#5f5853]">Creative studio</p>
            </div>
          </div>
          <div className="hidden rounded-full border border-[#d9c7b5] bg-[#f8f3ee] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#6d5f54] md:block">
            Portfolio builder
          </div>
        </div>
      </motion.header>

      <main className="relative z-20 mx-auto flex max-w-6xl flex-col items-center justify-center px-4 pb-20 pt-12 md:px-6 lg:min-h-[calc(100vh-120px)]">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#d9c7b5] bg-[#f8f3ee] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[#6d5f54]"
        >
          <span className="h-2 w-2 rounded-full bg-[#7e9a89] shadow-[0_0_18px_rgba(126,154,137,0.7)]" />
          Build with intention
        </motion.div>

        <div className="grid w-full items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="text-4xl font-medium leading-[0.95] text-[#1f1c1a] md:text-6xl lg:text-7xl"
            >
              Present your work
              <span className="mt-2 block text-[#8b6853]">
                with clarity and poise
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="mx-auto mt-5 max-w-xl text-base text-[#544f4a] md:text-lg lg:mx-0"
            >
              Create a portfolio that feels polished and personal, with a guided flow for creators, designers, and professionals who want to stand out without sounding generic.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26 }}
              className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:items-start"
            >
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onStart}
                className="group relative overflow-hidden rounded-full bg-[#2b2a28] px-7 py-3.5 text-sm font-medium text-[#f8f3ee] shadow-[0_18px_40px_rgba(43,42,40,0.18)] transition-all duration-300 md:px-8 md:text-base"
              >
                <span className="relative z-10">Start building</span>
              </motion.button>

              <div className="flex items-center gap-3 rounded-full border border-[#dccbb3] bg-[#f9f4ee] px-3 py-2 text-xs text-[#5e5551]">
                <span className="flex h-2.5 w-2.5 rounded-full bg-[#94ae9a]" />
                3-step guided setup
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-6 text-left lg:justify-start"
            >
              {[
                ['12+', 'Creative themes'],
                ['3 min', 'Average setup'],
                ['100%', 'Responsive design'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3 backdrop-blur-md">
                  <div className="text-xl font-semibold text-white md:text-2xl">{value}</div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-slate-400">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-slate-950/40 p-4 shadow-[0_30px_90px_rgba(15,23,42,0.8)] backdrop-blur-xl">
              <div className="rounded-[24px] border border-violet-400/20 bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950/50 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400">Preview</p>
                    <h3 className="mt-1 text-xl font-semibold text-white">Portfolio snapshot</h3>
                  </div>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-emerald-300">Live</span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/3 p-3">
                    <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500" />
                    <div className="flex-1">
                      <div className="h-2.5 w-24 rounded-full bg-violet-400/40" />
                      <div className="mt-2 h-2 w-16 rounded-full bg-slate-700" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {['Design', 'Code', 'Brand', 'Growth'].map((item, index) => (
                      <div key={item} className="rounded-2xl border border-white/5 bg-white/3 p-3 text-sm text-slate-300">
                        <div className="mb-2 h-2.5 w-14 rounded-full bg-gradient-to-r from-violet-500/50 to-cyan-500/50" />
                        <div className="h-1.5 w-20 rounded-full bg-slate-700" style={{ opacity: 0.8 + index * 0.07 }} />
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-white/5 bg-white/3 p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm text-slate-200">Featured project</span>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-violet-300">2026</span>
                    </div>
                    <div className="h-28 rounded-2xl bg-gradient-to-br from-violet-500/25 via-fuchsia-500/15 to-cyan-500/20" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

export default WelcomeScreen;