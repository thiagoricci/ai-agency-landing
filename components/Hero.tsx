'use client'

import { motion } from 'motion/react'
import { useReducedMotion } from 'motion/react'
import Link from 'next/link'
import { Spotlight } from './ui/Spotlight'
import { HeroTypewriter } from './HeroTypewriter'

export function Hero() {
  const shouldReduceMotion = useReducedMotion()

  const containerVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.1 },
        },
      }
    : {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.2 },
        },
      }

  const itemVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      }
    : {
        hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
        visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
      }

  return (
    <Spotlight className="relative min-h-screen flex flex-col justify-center items-center bg-[#030014] overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

      <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div
            variants={itemVariants}
            className="inline-block mb-3 sm:mb-4 md:mb-6 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <span className="text-[10px] sm:text-xs md:text-sm font-mono text-purple-400">NEURAL INC.</span>
          </motion.div>

          <motion.div variants={itemVariants}>
            <HeroTypewriter />
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-5 sm:mt-6 md:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center w-full sm:w-auto"
          >
            <Link href="/contact" className="w-auto max-w-[200px] sm:w-auto mx-auto sm:mx-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-4 sm:px-5 md:px-6 lg:px-8 py-2.5 sm:py-3 md:py-3.5 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full font-semibold text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-shadow text-sm sm:text-base min-h-[44px]"
              >
                Get Started
              </motion.button>
            </Link>
            <Link href="#how-we-work" className="w-auto max-w-[200px] sm:w-auto mx-auto sm:mx-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-4 sm:px-5 md:px-6 lg:px-8 py-2.5 sm:py-3 md:py-3.5 glass rounded-full font-semibold text-white hover:bg-white/10 transition-colors text-sm sm:text-base min-h-[44px]"
              >
                Learn More
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </Spotlight>
  )
}
