import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Github, Linkedin, Mail, Download } from 'lucide-react'
import profileImage from '../assets/profile_2.webp'
import resume from '../assets/Sudhakar_Resume.pdf'

const TypingText = ({ text, delay = 0 }) => {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText(displayedText + text[currentIndex])
        setCurrentIndex(currentIndex + 1)
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [currentIndex, text, displayedText])

  return (
    <span>
      {displayedText}
      {currentIndex < text.length && <span className="animate-pulse">|</span>}
    </span>
  )
}

const Hero = ({ isDark }) => {
  const [showTyping, setShowTyping] = useState(false)

  useEffect(() => {
    setShowTyping(true)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 md:px-8 gradient-bg">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Text Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-primary-600 dark:text-primary-400 font-semibold text-lg">
                Welcome to my portfolio
              </p>
            </motion.div>

            {/* Main Title */}
            <motion.h1 variants={itemVariants} className="text-hero">
              Hi, I'm{' '}
              <span className="gradient-text">
                {showTyping && <TypingText text="Sudhakar" />}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-semibold">
              Aspiring Software Developer
            </motion.p>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-body max-w-lg text-slate-600 dark:text-slate-400"
            >
              Building scalable and user-centric applications. I specialize in full-stack development with a passion for creating elegant solutions to complex problems.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#projects"
                className="btn-base bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:shadow-lg hover:shadow-primary-500/50 text-center"
              >
                View My Projects
              </a>
              <a
                href={resume}
                download="Sudhakar_Resume.pdf"
                className="btn-base border-2 border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-950 flex items-center justify-center gap-2"
              >
                <Download size={20} />
                Download Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex gap-4 pt-4">
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/Sudhakar-2022cs29"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-900 dark:text-white hover:bg-primary-600 dark:hover:bg-primary-600 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.linkedin.com/in/sudhakar-v-ab51a1296/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-900 dark:text-white hover:bg-primary-600 dark:hover:bg-primary-600 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:sudhakar20041027@gmail.com"
                className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-900 dark:text-white hover:bg-primary-600 dark:hover:bg-primary-600 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail size={24} />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center md:justify-end"
          >
            <motion.div
              className="relative w-64 h-64 md:w-80 md:h-80"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              {/* Animated Ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-border p-1"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <div className="w-full h-full bg-white dark:bg-slate-950 rounded-full" />
              </motion.div>

              {/* Glow Background */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-400/20 to-secondary-400/20 blur-2xl" />

              {/* Profile Image */}
              <motion.img
                src={profileImage}
                alt="Profile photo"
                className="relative w-full h-full object-cover rounded-full shadow-2xl"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              />

              {/* Available Badge */}
              <motion.div
                className="absolute bottom-6 right-6 bg-green-500 text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg flex items-center gap-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                Available for Work
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="flex justify-center mt-16"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <a href="#about" className="text-slate-600 dark:text-slate-400 hover:text-primary-600">
            <ChevronDown size={32} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
