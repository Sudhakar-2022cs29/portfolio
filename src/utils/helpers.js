// Theme utilities
export const toggleTheme = () => {
  const htmlElement = document.documentElement
  const isDark = htmlElement.classList.contains('dark')
  
  if (isDark) {
    htmlElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  } else {
    htmlElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  }
}

export const initTheme = () => {
  const isDarkMode = localStorage.getItem('theme') === 'dark' ||
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
  
  if (isDarkMode) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

// Smooth scroll helper
export const smoothScroll = (elementId) => {
  const element = document.getElementById(elementId)
  element?.scrollIntoView({ behavior: 'smooth' })
}

// Resume download
export const downloadResume = () => {
  const link = document.createElement('a')
  link.href = '/assets/resume.pdf'
  link.download = 'Sudhakar-Resume.pdf'
  link.click()
}
