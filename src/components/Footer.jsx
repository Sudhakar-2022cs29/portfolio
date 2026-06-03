import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Twitter, Heart } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Github, url: 'https://github.com/Sudhakar-2022cs29', label: 'GitHub' },
    { icon: Linkedin, url: 'https://www.linkedin.com/in/sudhakar-v-ab51a1296/', label: 'LinkedIn' },
    { icon: Mail, url: 'mailto:sudhakar20041027@gmail.com', label: 'Email' },
    { icon: Twitter, url: 'https://twitter.com/sudhakar', label: 'Twitter' },
  ]

  const footerLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="bg-slate-900 dark:bg-black text-white py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Top Section */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-slate-800"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Brand */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}>
            <h3 className="text-2xl font-bold gradient-text mb-2">Sudhakar</h3>
            <p className="text-slate-400 text-sm">
              Full-stack developer building beautiful and functional web applications.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-slate-400 hover:text-primary-400 transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Newsletter / Contact CTA */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}>
            <h4 className="font-semibold mb-4">Get In Touch</h4>
            <p className="text-slate-400 text-sm mb-4">
              Let's collaborate on your next project.
            </p>
            <a
              href="#contact"
              className="inline-block px-4 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors text-sm"
            >
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {/* Social Links */}
          <div className="flex justify-center gap-6">
            {socialLinks.map((link, index) => {
              const Icon = link.icon
              return (
                <motion.a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-slate-800 text-slate-400 hover:bg-primary-600 hover:text-white transition-colors"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={link.label}
                >
                  <Icon size={20} />
                </motion.a>
              )
            })}
          </div>

          {/* Copyright */}
          <motion.div
            className="text-center text-slate-400 text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <p className="flex items-center justify-center gap-1">
              © {currentYear} Sudhakar. Made with{' '}
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
              >
                <Heart size={16} className="text-red-500" />
              </motion.span>
              {' '}by Sudhakar
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            className="text-center text-slate-400 text-xs space-y-1"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <p>
              <a href="#" className="hover:text-primary-400 transition-colors">
                Privacy Policy
              </a>
              {' '} • {' '}
              <a href="#" className="hover:text-primary-400 transition-colors">
                Terms of Service
              </a>
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      <motion.a
        href="#home"
        className="fixed bottom-6 right-6 p-3 rounded-full bg-primary-600 text-white shadow-lg hover:bg-primary-700 transition-colors z-40"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
      >
        ↑
      </motion.a>
    </footer>
  )
}

export default Footer
