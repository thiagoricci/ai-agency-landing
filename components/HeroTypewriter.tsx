'use client'

import { motion, useMotionValue, useTransform, animate } from 'motion/react'
import { useEffect } from 'react'

export const HeroTypewriter = () => {
  const textIndex = useMotionValue(0)
  const texts = [
    "Modernize Your Web",
    "Automate Busywork",
    "Answer Every Call",
    "Engage Users 24/7",
  ]

  const baseText = useTransform(textIndex, (latest) => texts[latest] || '')
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => Math.round(latest))
  const displayText = useTransform(rounded, (latest) =>
    baseText.get().slice(0, latest)
  )
  const updatedThisRound = useMotionValue(true)

  useEffect(() => {
    animate(count, 60, {
      type: 'tween',
      duration: 3,
      ease: 'easeIn',
      repeat: Infinity,
      repeatType: 'reverse',
      repeatDelay: 2,
      onUpdate(latest) {
        if (updatedThisRound.get() === true && latest > 0) {
          updatedThisRound.set(false)
        } else if (updatedThisRound.get() === false && latest === 0) {
          if (textIndex.get() === texts.length - 1) {
            textIndex.set(0)
          } else {
            textIndex.set(textIndex.get() + 1)
          }
          updatedThisRound.set(true)
        }
      },
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white mb-4">
        Build Systems that
      </h1>

      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight mb-6">
        <span className="inline bg-clip-text text-transparent bg-gradient-to-r from-violet-500 to-cyan-500 whitespace-nowrap">
          <motion.span className="inline">{displayText}</motion.span>
          <CursorBlinker />
        </span>
      </h2>

      <p className="mt-6 text-sm sm:text-base md:text-lg text-zinc-400 max-w-2xl">
        We architect AI-powered automation systems that streamline operations and drive efficiency.
      </p>
    </div>
  )
}

// Separate component for the blinking cursor
const CursorBlinker = () => {
  return (
    <motion.div
      variants={{
        blinking: {
          opacity: [0, 0, 1, 1],
          transition: {
            duration: 1,
            repeat: Infinity,
            repeatDelay: 0,
            ease: 'linear',
            times: [0, 0.5, 0.5, 1],
          },
        },
      }}
      animate="blinking"
      className="inline-block h-6 sm:h-8 md:h-10 w-[3px] translate-y-1 bg-cyan-400 ml-1"
    />
  )
}
