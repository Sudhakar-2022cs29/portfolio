import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, Github, Twitter, MapPin, Send } from 'lucide-react'
import { contactData } from '../data/content'

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the form data to a backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Name */}
      <motion.div whileHover={{ y: -2 }}>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Your Name
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
          placeholder="John Doe"
        />
      </motion.div>

      {/* Email */}
      <motion.div whileHover={{ y: -2 }}>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Your Email
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
          placeholder="john@example.com"
        />
      </motion.div>

      {/* Subject */}
      <motion.div whileHover={{ y: -2 }}>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Subject
        </label>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
          placeholder="Project Inquiry"
        />
      </motion.div>

      {/* Message */}
      <motion.div whileHover={{ y: -2 }}>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Message
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all resize-none"
          placeholder="Your message here..."
        />
      </motion.div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        className="w-full px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-all flex items-center justify-center gap-2"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Send size={20} />
        Send Message
      </motion.button>

      {/* Success Message */}
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="p-4 bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 rounded-lg text-center font-semibold"
        >
          ✓ Message sent successfully!
        </motion.div>
      )}
    </motion.form>
  )
}

const Contact = () => {
  const iconMap = {
    Github: Github,
    Linkedin: Linkedin,
    Mail: Mail,
    Twitter: Twitter,
  }

  return (
    <section id="contact" className="py-20 px-4 md:px-8 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            I'm always open to new opportunities and interesting projects. Let's connect!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Email */}
            <motion.a
              href={`mailto:${contactData.email}`}
              className="flex items-start gap-4 p-6 rounded-lg bg-white dark:bg-slate-800 hover:shadow-lg transition-shadow group"
              whileHover={{ x: 10 }}
            >
              <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900/30 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Email</h3>
                <p className="text-slate-600 dark:text-slate-400">{contactData.email}</p>
              </div>
            </motion.a>

            {/* Phone */}
            <motion.a
              href={`tel:${contactData.phone}`}
              className="flex items-start gap-4 p-6 rounded-lg bg-white dark:bg-slate-800 hover:shadow-lg transition-shadow group"
              whileHover={{ x: 10 }}
            >
              <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900/30 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Phone</h3>
                <p className="text-slate-600 dark:text-slate-400">{contactData.phone}</p>
              </div>
            </motion.a>

            {/* Location */}
            <div className="flex items-start gap-4 p-6 rounded-lg bg-white dark:bg-slate-800">
              <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900/30">
                <MapPin size={24} className="text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Location</h3>
                <p className="text-slate-600 dark:text-slate-400">{contactData.location}</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Connect with me</h3>
              <div className="flex gap-4">
                {contactData.social.map((link, index) => {
                  const Icon = iconMap[link.icon] || Mail
                  return (
                    <motion.a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary-600 hover:text-white transition-colors"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label={link.name}
                    >
                      <Icon size={20} />
                    </motion.a>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

export default Contact
