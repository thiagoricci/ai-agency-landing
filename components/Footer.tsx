'use client'

import React, { useRef } from 'react'
import { useScroll, useTransform, motion, useReducedMotion } from 'motion/react'

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  })

  // Parallax Effect: The footer content moves slower than the scroll
  // creating a feeling of depth.
  const y = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-100, 0])

  return (
    <div
      ref={containerRef}
      className="relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-[800px]"
      style={{ clipPath: 'polygon(0% 0, 100% 0%, 100% 100%, 0 100%)' }}
    >
      <div className="fixed bottom-0 h-[400px] sm:h-[500px] md:h-[600px] lg:h-[800px] w-full bg-deep-space">
        <motion.div
          style={{ y }} // Apply the parallax logic
          className="h-full flex flex-col justify-between px-4 sm:px-6 md:px-8 lg:px-12 py-10 sm:py-16 md:py-20 lg:py-24"
        >
          {/* Top Section: CTA */}
          <div className="flex flex-col items-center justify-center flex-grow">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-zinc-500 mb-4 sm:mb-6 md:mb-8 uppercase tracking-widest font-mono text-[10px] sm:text-xs md:text-sm"
            >
              Ready for the shift?
            </motion.p>
            <InteractiveCTA />
          </div>

          {/* Bottom Section: Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 border-t border-white/10 pt-6 sm:pt-8 md:pt-12">
            <div className="col-span-1 sm:col-span-2 md:col-span-2">
              <h4 className="text-white font-bold text-lg sm:text-xl md:text-2xl mb-2 sm:mb-3 md:mb-4">NEURAL INC.</h4>
              <p className="text-zinc-500 text-xs sm:text-sm md:text-base max-w-xs">
                Building AI-powered automation systems that streamline operations and drive efficiency.
              </p>
            </div>

            <FooterColumn title="Platform" links={['Neural API', 'Enterprise', 'Case Studies']} />
            <FooterColumn title="Company" links={['About', 'Careers', 'Legal']} />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

// Helper: Interactive Text that fills with gradient on hover
const InteractiveCTA = () => {
  const shouldReduceMotion = useReducedMotion()
  
  return (
    <div className={`relative group cursor-pointer overflow-hidden ${shouldReduceMotion ? '' : ''}`}>
      {/* The Outline Text (Always visible) */}
      <h2 className="text-[8vw] sm:text-[10vw] md:text-[12vw] leading-[0.8] font-bold text-transparent bg-clip-text bg-gradient-to-b from-zinc-800 to-zinc-900 group-hover:opacity-0 transition-opacity duration-500">
        LET'S TALK
      </h2>

      {/* The Filled Gradient Text (Reveals on Hover) */}
      <div className={`absolute inset-0 overflow-hidden ${shouldReduceMotion ? 'h-full' : 'h-0 group-hover:h-full'} transition-[height] duration-500 ease-in-out`}>
        <h2 className="text-[8vw] sm:text-[10vw] md:text-[12vw] leading-[0.8] font-bold text-transparent bg-clip-text bg-gradient-to-r from-electric-violet to-electric-cyan">
          LET'S TALK
        </h2>
      </div>
    </div>
  )
}

const FooterColumn = ({ title, links }: { title: string; links: string[] }) => (
  <div className="flex flex-col gap-2 sm:gap-3 md:gap-4">
    <h5 className="text-zinc-300 font-mono text-[10px] sm:text-xs md:text-sm">{title}</h5>
    <ul className="space-y-1 sm:space-y-1.5 md:space-y-2">
      {links.map((link) => (
        <li key={link}>
          <a href="#" className="text-zinc-500 hover:text-white transition-colors text-xs sm:text-sm md:text-base">
            {link}
          </a>
        </li>
      ))}
    </ul>
  </div>
)
