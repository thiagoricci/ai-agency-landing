'use client'

import React, { useRef, useState } from "react";
import { motion, useSpring, useTransform, useMotionValue } from "motion/react";
import Link from 'next/link';

export const NeuralCTA = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Mouse position tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(false);
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[80vh] w-full flex flex-col items-center justify-center overflow-hidden bg-[#030014] py-20"
    >
      {/* 1. Background Grid (Warp Effect) */}
      <BackgroundGrid mouseX={mouseX} mouseY={mouseY} />

      {/* 2. The Content Layer */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        
        {/* Animated Badge */}
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md"
        >
            <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="text-sm font-mono text-zinc-300">ACCEPTING NEW VENTURES</span>
        </motion.div>

        {/* Headline */}
        <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold tracking-tighter text-white mb-12 max-w-4xl"
        >
            Ready to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-violet-400 to-cyan-400">
                Architect the Future?
            </span>
        </motion.h2>

        {/* 3. The Magnetic Button */}
        <MagneticButton mouseX={mouseX} mouseY={mouseY} isHovered={hovered} />
        
      </div>

      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
};

// Sub-component: The Magnetic Button
const MagneticButton = ({ mouseX, mouseY, isHovered }: any) => {
    // Spring physics for smooth "catch up" movement
    const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);
  
    // When hovered, the button moves 20% of the mouse distance (magnetic pull)
    // When not hovered, it stays at 0
    const transformX = useTransform(x, (val) => (isHovered ? val * 0.2 : 0));
    const transformY = useTransform(y, (val) => (isHovered ? val * 0.2 : 0));

    return (
        <Link href="/contact">
            <motion.button
                style={{ x: transformX, y: transformY }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="group relative flex items-center justify-center rounded-full bg-white px-8 py-3 font-bold text-black transition-colors hover:bg-zinc-200"
            >
                <span className="relative z-10 flex items-center gap-2">
                    Get Started
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                        <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </span>
                
                {/* Liquid Fill Effect on Hover (Optional aesthetic touch) */}
                <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                />
            </motion.button>
        </Link>
    );
}

// Sub-component: Background Grid with Parallax
const BackgroundGrid = ({ mouseX, mouseY }: any) => {
    // Grid moves opposite to mouse for depth
    const x = useTransform(mouseX, [-500, 500], [20, -20]);
    const y = useTransform(mouseY, [-500, 500], [20, -20]);

    return (
        <motion.div 
            style={{ x, y }}
            className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        >
            <div 
                className="absolute inset-0" 
                style={{
                    backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
                    backgroundSize: '4rem 4rem',
                    maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 70%)'
                }} 
            />
        </motion.div>
    )
}
