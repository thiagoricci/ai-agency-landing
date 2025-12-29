'use client'

import React, { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'motion/react'

// 1. The individual line component
const TextLine = ({ children }: { children: string }) => {
  const ref = useRef<HTMLParagraphElement>(null)

  // Track this specific element's position in the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    // "start end": When top of element hits bottom of viewport (Enters)
    // "end start": When bottom of element hits top of viewport (Leaves)
    offset: ['start end', 'end start'],
  })

  // Map scroll progress (0 to 1) to Opacity
  // 0 (Enter) -> 0.2 Opacity
  // 0.5 (Center) -> 1 Opacity (Active)
  // 1 (Leave) -> 0.2 Opacity
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 1, 0.2])

  // Map scroll progress to Blur for depth effect
  // 0.5 (Center) -> 0px blur (Sharp)
  // Edges -> 4px blur (Out of focus)
  const blur = useTransform(scrollYProgress, [0, 0.5, 1], ['4px', '0px', '4px'])
  
  // Optional: Slight scale effect for extra "pop"
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9])

  return (
    <motion.p
      ref={ref}
      style={{ opacity, filter: blur, scale }}
      className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white py-16 transition-colors"
    >
      {children}
    </motion.p>
  )
}

// 2. The Container Component
export function ScrollReveal() {
  const sentences = [
    "Manual work slows you.",
    "Customers wait too long.",
    "Data goes to waste.",
    "Competitors move ahead.",
    "AI automates the work.",
    "Voice agents answer calls.",
    "Chatbots engage instantly.",
    "Your business transforms.",
  ]

  return (
    <section className="bg-[#030014] min-h-[200vh] w-full flex flex-col items-center justify-center py-40">
      <div className="max-w-4xl px-6 text-center">
        {sentences.map((sentence, index) => (
          <TextLine key={index}>{sentence}</TextLine>
        ))}
      </div>
      
      {/* Visual Cue: Scroll Indicator */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 text-zinc-500 text-xs sm:text-sm font-mono animate-pulse">
        SCROLL TO READ
      </div>
    </section>
  )
}
