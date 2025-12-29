'use client'

import { motion } from 'motion/react'
import { useReducedMotion } from 'motion/react'

const logos = [
  { name: 'React', color: '#61DAFB' },
  { name: 'Next.js', color: '#000000' },
  { name: 'TypeScript', color: '#3178C6' },
  { name: 'Tailwind', color: '#06B6D4' },
  { name: 'Motion', color: '#8B5CF6' },
  { name: 'OpenAI', color: '#10A37F' },
]

export function LogoMarquee() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="py-10 sm:py-12 md:py-16 bg-zinc-950 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-4 sm:mb-6 md:mb-8">
        <p className="text-center text-[10px] sm:text-xs md:text-sm font-mono text-zinc-500 uppercase tracking-widest">
          Built With
        </p>
      </div>
      
      <div className="relative">
        <motion.div
          className="flex gap-6 sm:gap-8 md:gap-16"
          animate={shouldReduceMotion ? {} : {
            x: [0, -1000],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 20,
              ease: 'linear',
            },
          }}
        >
          {[...logos, ...logos, ...logos].map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex-shrink-0 flex items-center gap-1.5 sm:gap-2 opacity-40 hover:opacity-100 transition-opacity"
            >
              <div
                className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 rounded-lg"
                style={{ backgroundColor: logo.color }}
              />
              <span className="text-sm sm:text-base md:text-xl font-semibold text-white">{logo.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
