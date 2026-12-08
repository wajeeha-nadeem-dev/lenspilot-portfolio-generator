import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Ring, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useRef } from 'react';

// ===== 3D BACKGROUND =====
function ThreeScene() {
  const groupRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.04;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.015) * 0.04;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.2;
      ringRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.06) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <Sphere args={[0.5, 64, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#3b82f6"
          metalness={0.9}
          roughness={0.1}
          emissive="#3b82f6"
          emissiveIntensity={0.6}
        />
      </Sphere>
      <Sphere args={[0.25, 32, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#ffffff"
          metalness={0}
          roughness={0}
          emissive="#ffffff"
          emissiveIntensity={0.8}
          transparent
          opacity={0.4}
        />
      </Sphere>
      <Ring ref={ringRef} args={[0.8, 1.0, 64]} rotation={[0.3, 0.2, 0]}>
        <meshStandardMaterial
          color="#8b5cf6"
          metalness={0.7}
          roughness={0.2}
          emissive="#8b5cf6"
          emissiveIntensity={0.3}
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
        />
      </Ring>
      <Ring args={[1.2, 1.4, 64]} rotation={[-0.2, 0.5, 0.1]}>
        <meshStandardMaterial
          color="#06b6d4"
          metalness={0.6}
          roughness={0.2}
          emissive="#06b6d4"
          emissiveIntensity={0.2}
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </Ring>
      <Stars radius={10} depth={40} count={1500} factor={4} saturation={0} fade />
    </group>
  );
}

// ===== MAIN SPLASH SCREEN =====
function SplashScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Preparing your story...');

  useEffect(() => {
    const texts = [
      'Preparing your story...',
      'Polishing the details...',
      'Creating a refined first impression...',
      'Almost ready...',
      'Welcome!'
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 1.8;
        const index = Math.min(Math.floor(newProgress / 20), texts.length - 1);
        setLoadingText(texts[index]);
        return newProgress >= 100 ? 100 : newProgress;
      });
    }, 120);

    const timer = setTimeout(() => {
      onComplete();
    }, 2800);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <div className="h-screen w-screen relative overflow-hidden bg-[#f6f0e8] text-[#1d1b1a]">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,_rgba(179,125,90,0.10),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(93,122,109,0.10),_transparent_25%)]" />

      <div className="relative z-20 h-full flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-8"
        >
          <div
            className="w-28 h-28 rounded-[28px] flex items-center justify-center shadow-[0_22px_60px_rgba(77,62,51,0.12)] overflow-hidden border border-[#d8c3ae]"
            style={{ background: 'linear-gradient(135deg, #f7f1eb, #eadbc8)' }}
          >
            <div className="flex items-center justify-center h-16 w-16 rounded-[18px] bg-[#2d2926] text-[#f8f3ee] text-3xl font-semibold">L</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center"
        >
          <p className="text-[10px] uppercase tracking-[0.32em] text-[#7b6457]">LensPilot</p>
          <h1 className="mt-4 text-4xl md:text-5xl font-light tracking-[-0.04em] text-[#1f1c1a]">Portfolio Studio</h1>
          <p className="mt-3 text-sm text-[#5d5752] tracking-[0.12em] uppercase">{loadingText}</p>
        </motion.div>

        <div className="mt-8 w-full max-w-xs">
          <div className="h-1.5 w-full rounded-full bg-[#e9dfd5] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#2f2b28] via-[#b37d5a] to-[#5d7a6d]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SplashScreen;