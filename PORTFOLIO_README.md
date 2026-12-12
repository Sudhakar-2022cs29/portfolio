# Sudhakar's Modern Portfolio Website

A beautiful, responsive, and modern personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion.

## 🚀 Features

✨ **Modern Design**
- Clean and professional user interface
- Gradient backgrounds and smooth animations
- Beautiful color scheme with Indigo and Purple accents
- Fully responsive mobile-first design

🌙 **Dark/Light Mode**
- Toggle between dark and light themes
- Automatic theme persistence using localStorage
- System preference detection
- Smooth transitions between themes

👨‍💻 **Interactive Sections**
- **Hero Section**: Typing animation with profile image and social links
- **About**: Personal introduction with highlights
- **Skills**: Animated progress bars for technical skills
- **Projects**: Feature-rich project cards with GitHub links
- **Education**: Timeline-style education display
- **Contact**: Functional contact form and social integration
- **Navbar**: Sticky navigation with smooth scrolling
- **Footer**: Social links and quick navigation

⚡ **Performance**
- Optimized with Vite for fast development and build
- Lazy loading and code splitting
- SEO optimized
- Fast loading times

🎨 **Animations**
- Smooth scroll animations with Framer Motion
- Hover effects and transitions
- Typing animation in hero section
- Floating effects
- Page transition animations

## 📋 Sections Included

### 1. **Hero Section**
- Name with typing animation
- Professional title
- Tagline
- Call-to-action buttons
- Social media links
- Profile image with animated ring and glow effect
- "Available for Work" badge with floating animation

### 2. **About Me**
- Key introduction
- Personal description
- Highlights of interests and skills
- Profile image
- Call-to-action button

### 3. **Skills**
- Categorized by: Languages, Frontend, Backend, Database, Tools
- Animated progress bars
- Skill statistics
- Hover interactions

### 4. **Projects**
- 3 featured projects:
  1. Smart Garbage Management System (MERN)
  2. AI Diet & Nutrition Planner (React + Node.js)
  3. Smart Habit Tracker (React + Node.js)
- Project cards with images
- Technologies used
- Key features
- GitHub links
- Status badges
- Demo links (when available)

### 5. **Education**
- MCA Program (2025–2027)
- B.Sc Computer Science (2022–2025)
- Timeline-style display
- CGPA information
- Program status

### 6. **Contact**
- Contact form
- Email, phone, location
- Social media links

### 7. **Footer**
- Copyright information
- Quick navigation links
- Social icons
- Scroll-to-top button
- Year auto-update

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Package Manager**: npm

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Set Up Environment Variables
```bash
cp .env.example .env.local
```

Edit `.env.local` and update the URLs:
```
VITE_API_URL=http://localhost:5000
VITE_GITHUB_URL=https://github.com/your-username
VITE_LINKEDIN_URL=https://linkedin.com/in/your-profile
```

### Step 3: Add Profile Image
Place your profile image at `src/assets/profile.jpg` (or any other format).

### Step 4: Add Project Images (Optional)
Place your project images at:
- `src/assets/project1.jpg` - Smart Garbage Management
- `src/assets/project2.jpg` - AI Diet Planner
- `src/assets/project3.jpg` - Habit Tracker

### Step 5: Run Development Server
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

## 🏗️ Project Structure

```
portfolio/
├── src/
│   ├── components/          # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/                # Data files
│   │   ├── skills.js
│   │   ├── projects.js
│   │   └── content.js
│   ├── utils/               # Utility functions
│   │   └── helpers.js
│   ├── assets/              # Images and media
│   │   ├── profile.jpg
│   │   ├── project1.jpg
│   │   ├── project2.jpg
│   │   └── project3.jpg
│   ├── App.jsx              # Main App component
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore file
└── README.md                # This file
```

## 🎯 Customization Guide

### Update Personal Information

Edit `src/data/content.js` to update:
- About section text
- Contact information
- Social media links

### Update Skills

Edit `src/data/skills.js` to add/remove/modify skills

### Update Projects

Edit `src/data/projects.js` to add/modify projects

### Update Education

Edit `src/data/content.js` to update education data

### Change Color Scheme

Edit `tailwind.config.js\` to customize colors

## 🚀 Deployment

### Deploy on Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect Vite and configure it
6. Click "Deploy"

### Deploy on Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Build for Production

```bash
npm run build
```

## 📱 Responsive Design

Optimized for all devices:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1024px+)
- Large screens (1280px+)

## 🔧 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## 📝 Quick Start Checklist

- [ ] Install dependencies: `npm install`
- [ ] Add profile image: `src/assets/profile.jpg`
- [ ] Add project images: `src/assets/project*.jpg`
- [ ] Update personal info in `src/data/content.js`
- [ ] Update skills in `src/data/skills.js`
- [ ] Update projects in `src/data/projects.js`
- [ ] Update social links in all components
- [ ] Set custom colors in `tailwind.config.js` if desired
- [ ] Run dev server: `npm run dev`
- [ ] Deploy to Vercel or Netlify

## 📚 Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Framer Motion Documentation](https://www.framer.com/motion)
- [Lucide React Icons](https://lucide.dev)

## ⚙️ Configuration

All configurations use sensible defaults but can be customized:
- **Vite**: `vite.config.js` - Build and dev server settings
- **Tailwind**: `tailwind.config.js` - Theme and colors
- **PostCSS**: `postcss.config.js` - CSS processing

## 📄 License

MIT License - Feel free to use this template for your portfolio

## 👤 Author

**Sudhakar**
- Email: sudhakar20041027@gmail.com
- Phone: +91 63814 22721
- GitHub: [@sudhakar](https://github.com/sudhakar)
- LinkedIn: [sudhakar](https://linkedin.com/in/sudhakar)

---

**Made with ❤️ by Sudhakar** | Last Updated: March 2026
