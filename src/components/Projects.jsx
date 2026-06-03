import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink, Badge } from 'lucide-react'
import { projectsData } from '../data/projects'

const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <motion.div
      className="h-full rounded-xl overflow-hidden bg-white dark:bg-slate-800 shadow-lg hover:shadow-2xl transition-shadow"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Project Image */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-primary-400/20 to-secondary-400/20">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white rounded-full text-slate-900 hover:bg-primary-600 hover:text-white transition-colors"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={24} />
          </motion.a>
          {project.demo !== '#' && (
            <motion.a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-full text-slate-900 hover:bg-primary-600 hover:text-white transition-colors"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.95 }}
            >
              <ExternalLink size={24} />
            </motion.a>
          )}
        </div>

        {/* Status Badge */}
        <div className="absolute top-4 right-4">
          <Badge
            size={20}
            className={`${project.status === 'Completed'
                ? 'text-green-500 bg-green-100 dark:bg-green-900/30'
                : 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30'
              } p-2 rounded-full`}
          />
          <p
            className={`text-xs font-semibold mt-1 ${project.status === 'Completed'
                ? 'text-green-600 dark:text-green-400'
                : 'text-yellow-600 dark:text-yellow-400'
              }`}
          >
            {project.status}
          </p>
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6 space-y-4">
        {/* Title */}
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, idx) => (
            <motion.span
              key={idx}
              className="px-3 py-1 text-xs font-semibold bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full"
              whileHover={{ scale: 1.05 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>

        {/* Features */}
        <div className="pt-2 space-y-1">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Key Features:</p>
          <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
            {isExpanded ? (
              project.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-primary-600 dark:text-primary-400 font-bold">•</span>
                  <span>{feature}</span>
                </li>
              ))
            ) : (
              <>
                {project.features.slice(0, 2).map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-primary-600 dark:text-primary-400 font-bold">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
                {project.features.length > 2 && (
                  <li
                    className="text-primary-600 dark:text-primary-400 font-semibold cursor-pointer hover:underline"
                    onClick={() => setIsExpanded(true)}
                  >
                    +{project.features.length - 2} more features
                  </li>
                )}
              </>
            )}
            {isExpanded && project.features.length > 2 && (
              <li
                className="text-primary-600 dark:text-primary-400 font-semibold cursor-pointer hover:underline"
                onClick={() => setIsExpanded(false)}
              >
                Show less
              </li>
            )}
          </ul>
        </div>

        {/* Links */}
        <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-4 py-2 bg-slate-900 dark:bg-slate-700 text-white rounded-lg font-semibold text-center hover:bg-primary-600 transition-colors flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={16} />
            GitHub
          </motion.a>
          {project.demo !== '#' && (
            <motion.a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-2 border-2 border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400 rounded-lg font-semibold text-center hover:bg-primary-50 dark:hover:bg-primary-950 transition-colors flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ExternalLink size={16} />
              Demo
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 md:px-8 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Here are some of my recent projects showcasing my skills in full-stack development and problem-solving.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Want to see more projects?
          </p>
          <motion.a
            href="https://github.com/Sudhakar-2022cs29"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={20} />
            Visit My GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
