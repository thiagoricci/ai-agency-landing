'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We analyze your workflows and identify where AI automation can drive maximum efficiency.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'We design AI architectures that learn from your data and automate repetitive tasks.',
  },
  {
    number: '03',
    title: 'Development',
    description: 'We build intelligent automation systems with state-of-the-art AI models.',
  },
  {
    number: '04',
    title: 'Deployment',
    description: 'Launch with confidence. We continuously monitor, optimize, and scale your automation solutions.',
  },
]

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section id="how-we-work" ref={containerRef} className="py-24 px-4 bg-[#030014]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            How We Work
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            A proven methodology for building AI-powered automation systems.
          </p>
        </motion.div>

        <div className="relative">
          {steps.map((step, index) => {
            const targetRef = useRef<HTMLDivElement>(null)
            const { scrollYProgress } = useScroll({
              target: targetRef,
              offset: ['start end', 'end start'],
            })

            const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])
            const y = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100])
            const opacity = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0, 1, 1, 0, 0])

            return (
              <div
                key={index}
                ref={targetRef}
                className="sticky top-32 mb-8"
                style={{ zIndex: index + 1 }}
              >
                <motion.div
                  style={{ scale, y, opacity }}
                  className="glass rounded-3xl p-8 md:p-12"
                >
                  <div className="flex items-start gap-6">
                    <span className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                        {step.title}
                      </h3>
                      <p className="text-zinc-400 text-lg">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
