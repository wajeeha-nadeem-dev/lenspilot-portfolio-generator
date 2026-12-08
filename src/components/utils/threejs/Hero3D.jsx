import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

function Hero3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        containerRef.current.style.transform = `perspective(800px) rotateX(${y * 3}deg) rotateY(${x * 3}deg)`;
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#070b16]">
      
      {/* ===== ANIMATED GRADIENT BACKGROUND ===== */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(ellipse at 20% 50%, rgba(59,130,246,0.08) 0%, transparent 60%)',
              'radial-gradient(ellipse at 80% 50%, rgba(139,92,246,0.08) 0%, transparent 60%)',
              'radial-gradient(ellipse at 50% 20%, rgba(6,182,212,0.08) 0%, transparent 60%)',
              'radial-gradient(ellipse at 20% 50%, rgba(59,130,246,0.08) 0%, transparent 60%)'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* ===== 3D TILT CONTAINER ===== */}
      <div 
        ref={containerRef}
        className="absolute inset-0 transition-transform duration-200 ease-out flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* ===== FLOATING GLOW RINGS ===== */}
        <div className="relative w-full max-w-4xl mx-auto" style={{ transform: 'translateZ(50px)' }}>
          
          {/* Ring 1 - Outer */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 md:w-[400px] md:h-[400px] rounded-full border border-blue-500/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Ring 2 - Middle */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 md:w-[300px] md:h-[300px] rounded-full border border-purple-500/15"
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Ring 3 - Inner */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-[200px] md:h-[200px] rounded-full border border-cyan-500/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />

          {/* Center Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 md:w-36 md:h-36 rounded-full bg-blue-500/5 blur-2xl animate-pulse" />

          {/* Floating Dot Particles */}
          {[...Array(30)].map((_, i) => {
            const angle = (i / 30) * Math.PI * 2;
            const radius = 100 + Math.random() * 150;
            return (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full"
                style={{
                  background: `radial-gradient(circle, ${['#3b82f6', '#8b5cf6', '#06b6d4', '#f472b6', '#34d399'][i % 5]}, transparent)`,
                  x: Math.cos(angle) * radius - 6,
                  y: Math.sin(angle) * radius - 6,
                  opacity: 0.2 + Math.random() * 0.3
                }}
                animate={{
                  scale: [0.5, 1.5, 0.5],
                  opacity: [0.1, 0.4, 0.1]
                }}
                transition={{
                  duration: 3 + Math.random() * 3,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                  ease: "easeInOut"
                }}
              />
            );
          })}
        </div>
      </div>

      {/* ===== FLOATING PARTICLES ===== */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 2 + Math.random() * 4,
              height: 2 + Math.random() * 4,
              background: `radial-gradient(circle, ${['#3b82f6', '#8b5cf6', '#06b6d4', '#f472b6', '#34d399'][i % 5]}, transparent)`,
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              opacity: 0.05 + Math.random() * 0.15
            }}
            animate={{
              y: [0, -30 - Math.random() * 50, 0],
              x: [0, (Math.random() - 0.5) * 30, 0],
              opacity: [0.03, 0.15, 0.03]
            }}
            transition={{
              duration: 15 + Math.random() * 20,
              repeat: Infinity,
              delay: Math.random() * 15,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* ===== SUBTLE GRID ===== */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }} />
      </div>
    </div>
  );
}

export default Hero3D;