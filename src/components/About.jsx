import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { aboutData } from '../data/content'
import profileImage from '../assets/profile_2.webp'

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="about" className="py-20 px-4 md:px-8 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* About Image */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <motion.div
              className="relative w-64 h-64 md:w-72 md:h-72"
              whileHover={{ scale: 1.05 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-400/30 to-secondary-400/30 rounded-2xl blur-2xl" />
              <img
                src={profileImage}
                alt="Profile photo"
                className="relative w-full h-full object-cover rounded-2xl shadow-xl"
              />
            </motion.div>
          </motion.div>

          {/* About Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div>
              <motion.h2
                className="text-4xl md:text-5xl font-bold mb-4"
                variants={itemVariants}
              >
                About <span className="gradient-text">Me</span>
              </motion.h2>
              <div className="h-1 w-20 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full" />
            </div>

            {/* Main Content */}
            <motion.div variants={itemVariants} className="space-y-4">
              <p className="text-body text-slate-600 dark:text-slate-400">
                {aboutData.intro}
              </p>
              <p className="text-body text-slate-600 dark:text-slate-400">
                {aboutData.description}
              </p>
            </motion.div>

            {/* Highlights */}
            <motion.div variants={itemVariants} className="space-y-3 pt-4">
              {aboutData.highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3 text-slate-700 dark:text-slate-300"
                  whileHover={{ x: 10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Sparkles className="text-primary-600 dark:text-primary-400 flex-shrink-0" size={20} />
                  <span className="font-medium">{highlight}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div variants={itemVariants} className="pt-6">
              <a
                href="#contact"
                className="inline-block px-8 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-all"
              >
                Let's Connect
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
