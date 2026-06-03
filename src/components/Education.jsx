import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Calendar, Award } from 'lucide-react'
import { educationData } from '../data/content'

const EducationCard = ({ education, index, isEven }) => {
  return (
    <motion.div
      className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${
        isEven && 'md:grid-cols-2 md:[direction:rtl]'
      }`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
    >
      {/* Timeline Dot */}
      <div className="hidden md:flex items-center justify-center">
        <motion.div
          className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white shadow-lg"
          whileHover={{ scale: 1.2 }}
        >
          <GraduationCap size={28} />
        </motion.div>
      </div>

      {/* Content */}
      <motion.div
        className={`p-6 rounded-xl bg-white dark:bg-slate-800 shadow-lg ${
          isEven && 'md:[direction:ltr]'
        }`}
      >
        {/* Degree */}
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          {education.degree}
        </h3>

        {/* Institution */}
        <p className="text-lg text-primary-600 dark:text-primary-400 font-semibold mb-4">
          {education.institution}
        </p>

        {/* Duration */}
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-3">
          <Calendar size={18} />
          <span>{education.duration}</span>
        </div>

        {/* Status */}
        <div className="flex items-center gap-2 mb-4">
          <Award
            size={18}
            className={education.status === 'Completed' ? 'text-green-500' : 'text-yellow-500'}
          />
          <span
            className={`font-semibold ${
              education.status === 'Completed'
                ? 'text-green-600 dark:text-green-400'
                : 'text-yellow-600 dark:text-yellow-400'
            }`}
          >
            {education.status}
          </span>
        </div>

        {/* Description */}
        <p className="text-slate-600 dark:text-slate-400 mb-4">
          {education.description}
        </p>

        {/* CGPA */}
        <div className="inline-block px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            CGPA: <span className="text-primary-600 dark:text-primary-400">{education.cgpa}</span>
          </span>
        </div>
      </motion.div>
    </motion.div>
  )
}

const Education = () => {
  return (
    <section id="education" className="py-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Education & <span className="gradient-text">Qualifications</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            My academic journey and educational background in computer science.
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="space-y-12">
          {educationData.map((education, index) => (
            <EducationCard
              key={education.id}
              education={education}
              index={index}
              isEven={index % 2 === 1}
            />
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-12 border-t border-slate-200 dark:border-slate-800"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {[
            { title: 'Degree Programs', value: '2' },
            { title: 'Average CGPA', value: '8.6+' },
            { title: 'Certifications', value: '5+' },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="text-center p-6 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              whileHover={{ y: -10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <motion.div
                className="text-3xl font-bold gradient-text mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {item.value}
              </motion.div>
              <p className="text-sm text-slate-600 dark:text-slate-400">{item.title}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Education
