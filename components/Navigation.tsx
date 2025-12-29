'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import { useReducedMotion } from 'motion/react'
import { Home, Briefcase, Phone, Menu, X } from 'lucide-react'

// Logo Component - Abstract AI symbol with gradient
function Logo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      {/* Outer hexagon frame */}
      <path
        d="M20 2L36 11V29L20 38L4 29V11L20 2Z"
        stroke="url(#logoGradient)"
        strokeWidth="2"
        fill="none"
        opacity="0.6"
      />
      {/* Inner AI symbol - abstract neural node */}
      <circle cx="20" cy="20" r="6" fill="url(#logoGradient)" />
      {/* Orbiting nodes */}
      <circle cx="20" cy="8" r="2.5" fill="url(#logoGradient)" opacity="0.8" />
      <circle cx="32" cy="20" r="2.5" fill="url(#logoGradient)" opacity="0.8" />
      <circle cx="20" cy="32" r="2.5" fill="url(#logoGradient)" opacity="0.8" />
      <circle cx="8" cy="20" r="2.5" fill="url(#logoGradient)" opacity="0.8" />
      {/* Connection lines */}
      <line x1="20" y1="14" x2="20" y2="10.5" stroke="url(#logoGradient)" strokeWidth="1.5" opacity="0.5" />
      <line x1="26" y1="20" x2="29.5" y2="20" stroke="url(#logoGradient)" strokeWidth="1.5" opacity="0.5" />
      <line x1="20" y1="26" x2="20" y2="29.5" stroke="url(#logoGradient)" strokeWidth="1.5" opacity="0.5" />
      <line x1="14" y1="20" x2="10.5" y2="20" stroke="url(#logoGradient)" strokeWidth="1.5" opacity="0.5" />
    </svg>
  )
}

const navItems = [
  { href: '/', text: 'Home', icon: Home },
  { href: '/#services', text: 'Services', icon: Briefcase },
  { href: '/contact', text: 'Contact', icon: Phone },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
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
        hidden: { opacity: 0, y: -20, filter: 'blur(10px)' },
        visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
      }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden lg:block glass-effect rounded-full transition-all duration-300 ${
          scrolled
            ? 'px-4 py-2 w-[50%]'
            : 'px-6 py-4 w-[90%]'
        }`}
      >
        <motion.div variants={itemVariants} className="flex items-center justify-between gap-8">
          {/* Logo + Brand Name */}
          <motion.div variants={itemVariants}>
            <Link href="/" className="flex items-center gap-3">
              <Logo
                className={`transition-all duration-300 ${
                  scrolled ? 'h-6 w-6' : 'h-9 w-9'
                }`}
              />
              <span
                className={`font-bold transition-all duration-300 ${
                  scrolled ? 'text-base' : 'text-2xl'
                }`}
                style={{
                  background: 'linear-gradient(90deg, #8b5cf6 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Neural Inc.
              </span>
            </Link>
          </motion.div>

          {/* Navigation Links */}
          <motion.div variants={itemVariants} className="flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 text-white/80 hover:text-white transition-colors group"
                >
                  <Icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className={`transition-all duration-300 ${scrolled ? 'hidden lg:inline' : ''}`}>
                    {item.text}
                  </span>
                </Link>
              )
            })}
          </motion.div>

          {/* CTA Button */}
          <motion.div variants={itemVariants}>
            <Link
              href="/contact"
              className={`bg-gradient-primary text-white font-semibold rounded-full shadow-glow-blue hover:shadow-glow-blue-lg transition-all duration-300 ${
                scrolled ? 'px-4 py-1.5 text-sm' : 'px-6 py-2.5'
              }`}
            >
              Get Started
            </Link>
          </motion.div>
        </motion.div>
      </motion.nav>

      {/* Mobile Navigation */}
      <motion.nav
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="fixed top-2 sm:top-3 left-2 sm:left-3 right-2 sm:right-3 z-50 lg:hidden"
      >
        <motion.div variants={itemVariants} className="glass-effect rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3">
          <div className="flex items-center justify-between">
            {/* Logo + Brand Name */}
            <Link href="/" className="flex items-center gap-2">
              <Logo className="h-5 w-5 sm:h-6 sm:w-6" />
              <span
                className="font-bold text-sm sm:text-base"
                style={{
                  background: 'linear-gradient(90deg, #8b5cf6 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Neural Inc.
              </span>
            </Link>

            {/* Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="relative w-11 h-11 flex flex-col items-center justify-center gap-1.5 text-white rounded-lg hover:bg-white/10 transition-colors active:scale-95"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              <span
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>
          </div>

          {/* Expandable Menu */}
          <div
            className={`overflow-hidden transition-all duration-300 ${
              mobileMenuOpen ? 'max-h-96 sm:max-h-80 mt-3 sm:mt-4' : 'max-h-0'
            }`}
          >
            <div className="flex flex-col gap-2 sm:gap-1 pt-3 border-t border-white/10">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-4 sm:py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-all active:scale-95 min-h-[52px]"
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="font-medium text-base">{item.text}</span>
                  </Link>
                )
              })}
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 bg-gradient-primary text-white font-semibold rounded-xl px-4 py-4 sm:py-3.5 text-center shadow-glow-blue hover:shadow-glow-blue-lg transition-all active:scale-95 min-h-[52px] flex items-center justify-center"
              >
                Get Started
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.nav>
    </>
  )
}
