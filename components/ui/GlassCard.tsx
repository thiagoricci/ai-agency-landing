'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function GlassCard({ children, className = '', hover = true }: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        'glass rounded-3xl p-8 relative overflow-hidden',
        hover && 'group',
        className
      )}
      whileHover={hover ? { scale: 0.98 } : undefined}
      transition={{ duration: 0.2 }}
    >
      {hover && (
        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      )}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  )
}
