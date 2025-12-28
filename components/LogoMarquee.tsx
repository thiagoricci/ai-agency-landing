'use client'

import { motion } from 'motion/react'

const logos = [
  { name: 'React', color: '#61DAFB' },
  { name: 'Next.js', color: '#000000' },
  { name: 'TypeScript', color: '#3178C6' },
  { name: 'Tailwind', color: '#06B6D4' },
  { name: 'Motion', color: '#8B5CF6' },
  { name: 'OpenAI', color: '#10A37F' },
]

export function LogoMarquee() {
  return (
    <section className="py-16 bg-zinc-950 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <p className="text-center text-sm font-mono text-zinc-500 uppercase tracking-widest">
          Built With
        </p>
      </div>
      
      <div className="relative">
        <motion.div
          className="flex gap-16"
          animate={{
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
              className="flex-shrink-0 flex items-center gap-2 opacity-40 hover:opacity-100 transition-opacity"
            >
              <div
                className="w-8 h-8 rounded-lg"
                style={{ backgroundColor: logo.color }}
              />
              <span className="text-xl font-semibold text-white">{logo.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
