'use client'

import React, { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { GlowCard } from '@/components/ui/spotlight-card'

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSuccess(true)
    // Reset form after delay
    setTimeout(() => {
      setIsSuccess(false)
      setFormData({ name: '', email: '', message: '' })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section className="relative w-full bg-[#030014] pt-20 sm:pt-24 md:pt-32 pb-8 overflow-hidden">
      {/* Gradient Mesh Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-48 sm:w-64 md:w-96 h-48 sm:h-64 md:h-96 bg-electric-violet/20 rounded-full blur-[60px] sm:blur-[80px] md:blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-48 sm:w-64 md:w-96 h-48 sm:h-64 md:h-96 bg-electric-cyan/20 rounded-full blur-[60px] sm:blur-[80px] md:blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <GlowCard
            glowColor="blue"
            customSize={true}
            className="!grid-rows-[1fr] !gap-0 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 lg:p-12"
          >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-6 sm:mb-8 md:mb-12">
            {/* Animated Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="mb-3 sm:mb-4 md:mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-cyan opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-electric-cyan"></span>
              </span>
              <span className="text-[10px] sm:text-xs md:text-sm font-mono text-zinc-300">GET IN TOUCH</span>
            </motion.div>

            {/* Headline */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-white mb-2 sm:mb-3 md:mb-4">
              Let's Build Something{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-violet to-electric-cyan">
                Extraordinary
              </span>
            </h2>

            {/* Subtext */}
            <p className="text-zinc-400 text-sm sm:text-base md:text-lg">
              Share your vision and we'll make it reality
            </p>
          </motion.div>

          {/* Form */}
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 sm:py-8 md:py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto mb-3 sm:mb-4 md:mb-6 rounded-full bg-gradient-to-r from-electric-violet to-electric-cyan flex items-center justify-center"
              >
                <svg
                  className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </motion.div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1.5 sm:mb-2">Message Sent!</h3>
              <p className="text-zinc-400 text-xs sm:text-sm md:text-base">We'll get back to you soon.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 md:space-y-6">
              {/* Name Field */}
              <motion.div variants={itemVariants}>
                <label
                  htmlFor="name"
                  className="block text-[10px] sm:text-xs md:text-sm font-mono text-zinc-400 uppercase tracking-widest mb-1.5 sm:mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-electric-violet focus:shadow-glow-blue transition-all duration-300 text-sm sm:text-base min-h-[44px]"
                  placeholder="Your name"
                />
              </motion.div>

              {/* Email Field */}
              <motion.div variants={itemVariants}>
                <label
                  htmlFor="email"
                  className="block text-[10px] sm:text-xs md:text-sm font-mono text-zinc-400 uppercase tracking-widest mb-1.5 sm:mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-electric-violet focus:shadow-glow-blue transition-all duration-300 text-sm sm:text-base min-h-[44px]"
                  placeholder="your@email.com"
                />
              </motion.div>

              {/* Message Field */}
              <motion.div variants={itemVariants}>
                <label
                  htmlFor="message"
                  className="block text-[10px] sm:text-xs md:text-sm font-mono text-zinc-400 uppercase tracking-widest mb-1.5 sm:mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-electric-violet focus:shadow-glow-blue transition-all duration-300 resize-none text-sm sm:text-base min-h-[44px]"
                  placeholder="Tell us about your project..."
                />
              </motion.div>

              {/* Submit Button */}
              <motion.div variants={itemVariants} className="pt-1 sm:pt-2 md:pt-4">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full relative group overflow-hidden rounded-lg bg-gradient-to-r from-electric-violet to-electric-cyan px-5 sm:px-6 md:px-8 py-3 sm:py-3.5 md:py-4 font-bold text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base min-h-[44px]"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24">
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                        </motion.span>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <motion.svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:w-[18px] sm:h-[18px] md:w-[20px] md:h-[20px]"
                        >
                          <path
                            d="M7 17L17 7M17 7H7M17 7V17"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </motion.svg>
                      </>
                    )}
                  </span>
                  
                  {/* Hover Glow Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-electric-violet to-electric-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-lg"
                  />
                </motion.button>
              </motion.div>
            </form>
          )}
          </GlowCard>
        </motion.div>
      </div>
    </section>
  )
}
