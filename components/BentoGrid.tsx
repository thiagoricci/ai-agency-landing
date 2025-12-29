'use client'

import { motion } from 'motion/react'
import { useReducedMotion } from 'motion/react'
import { GlowCard } from '@/components/ui/spotlight-card'

const cards = [
  {
    title: 'Web Development',
    description: 'Custom websites and web applications built with modern technologies like React, Next.js, and TypeScript.',
    col: 'col-span-1 md:col-span-2',
    bg: 'bg-gradient-to-br from-purple-900/20 to-purple-900/5',
    glowColor: 'blue' as const,
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 8C4 5.79086 5.79086 4 8 4H40C42.2091 4 44 5.79086 44 8V32C44 34.2091 42.2091 36 40 36H8C5.79086 36 4 34.2091 4 32V8Z" stroke="url(#web-dev-gradient)" strokeWidth="2"/>
        <path d="M4 12H44" stroke="url(#web-dev-gradient)" strokeWidth="2"/>
        <circle cx="10" cy="8" r="1.5" fill="#8b5cf6"/>
        <circle cx="15" cy="8" r="1.5" fill="#06b6d4"/>
        <circle cx="20" cy="8" r="1.5" fill="#8b5cf6"/>
        <path d="M14 24L18 28L26 20" stroke="url(#web-dev-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="web-dev-gradient" x1="4" y1="4" x2="44" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8b5cf6"/>
            <stop offset="1" stopColor="#06b6d4"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    title: 'AI Automation',
    description: 'Custom automations that streamline workflows and boost efficiency.',
    col: 'col-span-1',
    bg: 'bg-gradient-to-br from-purple-900/20 to-purple-900/5',
    glowColor: 'purple' as const,
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 4L28 16H40L30 24L34 36L24 28L14 36L18 24L8 16H20L24 4Z" stroke="url(#automation-gradient)" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M24 16V28" stroke="url(#automation-gradient)" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="24" cy="32" r="3" stroke="url(#automation-gradient)" strokeWidth="2"/>
        <defs>
          <linearGradient id="automation-gradient" x1="8" y1="4" x2="40" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8b5cf6"/>
            <stop offset="1" stopColor="#06b6d4"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    title: 'Voice Agents',
    description: 'Natural voice assistants for calls, scheduling, and support.',
    col: 'col-span-1',
    bg: 'bg-gradient-to-br from-purple-900/20 to-purple-900/5',
    glowColor: 'green' as const,
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="4" width="12" height="20" rx="6" stroke="url(#voice-gradient)" strokeWidth="2"/>
        <path d="M12 22C12 28.6274 17.3726 34 24 34C30.6274 34 36 28.6274 36 22" stroke="url(#voice-gradient)" strokeWidth="2" strokeLinecap="round"/>
        <path d="M24 34V44" stroke="url(#voice-gradient)" strokeWidth="2" strokeLinecap="round"/>
        <path d="M18 44H30" stroke="url(#voice-gradient)" strokeWidth="2" strokeLinecap="round"/>
        <path d="M8 20V22" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round"/>
        <path d="M40 20V22" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round"/>
        <path d="M10 16L11 18" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round"/>
        <path d="M38 16L37 18" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round"/>
        <defs>
          <linearGradient id="voice-gradient" x1="12" y1="4" x2="36" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8b5cf6"/>
            <stop offset="1" stopColor="#06b6d4"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    title: 'AI Chatbots',
    description: 'Intelligent conversational agents that engage your customers 24/7, answer questions, and provide assistance.',
    col: 'col-span-1 md:col-span-2',
    bg: 'bg-gradient-to-br from-purple-900/20 to-purple-900/5',
    glowColor: 'orange' as const,
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 12C4 9.79086 5.79086 8 8 8H40C42.2091 8 44 9.79086 44 12V32C44 34.2091 42.2091 36 40 36H24L12 44V36H8C5.79086 36 4 34.2091 4 32V12Z" stroke="url(#chat-gradient)" strokeWidth="2"/>
        <circle cx="14" cy="22" r="2" fill="#8b5cf6"/>
        <circle cx="24" cy="22" r="2" fill="#06b6d4"/>
        <circle cx="34" cy="22" r="2" fill="#8b5cf6"/>
        <path d="M8 16H40" stroke="url(#chat-gradient)" strokeWidth="2" strokeLinecap="round"/>
        <defs>
          <linearGradient id="chat-gradient" x1="4" y1="8" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8b5cf6"/>
            <stop offset="1" stopColor="#06b6d4"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
]

export function BentoGrid() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="services" className="py-12 sm:py-16 md:py-24 px-4 bg-[#030014]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-3 md:mb-4">
            AI-Powered Solutions
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            We build intelligent automation systems that eliminate manual work, streamline operations, and drive unprecedented efficiency.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              className={`${card.col}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : i * 0.1 }}
              viewport={{ once: true }}
            >
              <GlowCard
                glowColor={card.glowColor}
                customSize={true}
                className="relative group overflow-hidden rounded-xl sm:rounded-2xl md:rounded-3xl border border-white/10 bg-gradient-to-br from-purple-900/20 to-purple-900/5 p-4 sm:p-5 md:p-6 lg:p-8"
              >
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="mb-2 sm:mb-3 md:mb-4">{card.icon}</div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-1.5 sm:mb-2">{card.title}</h3>
                  <p className="text-zinc-400 text-xs sm:text-sm md:text-base">{card.description}</p>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
