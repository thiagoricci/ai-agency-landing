'use client'

import { motion } from 'motion/react'
import { useRef, useState } from 'react'

interface SpotlightProps {
  children: React.ReactNode
  className?: string
  size?: number
  opacity?: number
}

export function Spotlight({ children, className = '', size = 600, opacity = 0.15 }: SpotlightProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative group ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        animate={{
          background: `radial-gradient(${size}px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, ${opacity}), transparent 40%)`,
        }}
      />
      {children}
    </div>
  )
}
