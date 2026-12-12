# 🚀 Complete Setup & Deployment Guide

## Table of Contents
1. [Local Setup](#local-setup)
2. [Customization](#customization)
3. [Deployment](#deployment)
4. [Troubleshooting](#troubleshooting)

---

## Local Setup

### Prerequisites
- Node.js v16+ ([Download](https://nodejs.org/))
- npm v8+ (comes with Node.js)
- Git (optional, for version control)
- A code editor (VS Code recommended)

### Step-by-Step Installation

#### 1️⃣ Install Dependencies
```bash
cd c:\Users\DELL\Desktop\portfolio
npm install
```

This installs all required packages:
- react, react-dom
- framer-motion
- lucide-react
- tailwindcss
- vite

#### 2️⃣ Configure Environment
```bash
# Create local environment file
copy .env.example .env.local
```

Edit `.env.local`:
```
VITE_API_URL=http://localhost:5000
VITE_GITHUB_URL=https://github.com/sudhakar
VITE_LINKEDIN_URL=https://linkedin.com/in/sudhakar
```

#### 3️⃣ Add Images
Create `src/assets/` folder and add:
- **profile.jpg** - Your profile photo (circular display)
- **project1.jpg** - Smart Garbage Management project
- **project2.jpg** - AI Diet Planner project
- **project3.jpg** - Habit Tracker project

**Image Specifications:**
- Profile: Square image (500x500px minimum)
- Projects: Landscape images (1200x600px recommended)
- Format: JPG, PNG, or WebP
- Optimized file size: < 200KB each

#### 4️⃣ Start Development Server
```bash
npm run dev
```

**Output:**
```
  VITE v4.4.5  ready in 123 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

Visit `http://localhost:3000` in your browser!

---

## Customization

### 1. Update Personal Information

**File:** `src/data/content.js`

```javascript
export const aboutData = {
  intro: 'Your introduction here...',
  description: 'Your detailed description...',
  highlights: [
    'Your highlight 1',
    'Your highlight 2',
    'Your highlight 3',
  ],
}

export const contactData = {
  email: 'your@email.com',
  phone: '+91 XXXXX XXXXX',
  location: 'Your Location',
  social: [ /* ... */ ],
}
```

### 2. Update Skills

**File:** `src/data/skills.js`

```javascript
export const skillsData = {
  languages: [
    { name: 'Language Name', level: 85 }, // 0-100
  ],
  frontend: [
    { name: 'Technology', level: 90 },
  ],
  // Add more categories as needed
}
```

### 3. Update Projects

**File:** `src/data/projects.js`

```javascript
export const projectsData = [
  {
    id: 1,
    title: 'Project Title',
    description: 'Short description',
    longDescription: 'Detailed description',
    technologies: ['React', 'Node.js'],
    features: [
      'Feature 1',
      'Feature 2',
      'Feature 3',
    ],
    image: '/assets/project1.jpg',
    github: 'https://github.com/Sudhakar-2022cs29',
    demo: 'https://project-demo.com',
    status: 'Completed', // or 'In Development'
  },
  // Add more projects
]
```

### 4. Update Education

**File:** `src/data/content.js`

```javascript
export const educationData = [
  {
    id: 1,
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Bharathiar University',
    duration: '2025 – 2027',
    status: 'Pursuing',
    description: 'Description of your program...',
    cgpa: '7.0+',
  },
  // Add more education entries
]
```

### 5. Customize Theme Colors

**File:** `tailwind.config.js`

```javascript
colors: {
  primary: {
    50: '#f0f4ff',    // Lightest
    500: '#6366f1',   // Main color
    600: '#4f46e5',
    700: '#4338ca',
    900: '#312e81',   // Darkest
  },
  secondary: {
    // Similar structure for secondary color
  }
}
```

**Recommended Color Combinations:**
- Indigo + Purple (current - professional)
- Blue + Cyan (modern-tech)
- Orange + Red (energetic)
- Green + Teal (eco/growth)

### 6. Update Social Links

Update in these files:
- `src/components/Hero.jsx` - Hero section links
- `src/components/Contact.jsx` - Contact section links
- `src/components/Footer.jsx` - Footer links

Replace placeholder URLs:
```javascript
href="https://github.com/Sudhakar-2022cs29"
href="https://linkedin.com/in/your-profile"
href="mailto:your@email.com"
href="https://twitter.com/your-handle"
```

### 7. Add Resume Download

1. Place your resume at `public/assets/resume.pdf`
2. The download button automatically uses this path

---

## Deployment

### Option 1: Vercel (Recommended & Free)

**Pros:** Automatic deployments from git, fast, zero-config

#### Setup:
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click **"New Project"**
4. Connect your GitHub account
5. Select your portfolio repository
6. Click **"Deploy"**

**Vercel automatically:**
- Detects Vite + React
- Builds your project
- Deploys globally
- Provides HTTPS

**Your live URL:** `https://your-portfolio.vercel.app`

#### Custom Domain:
1. In Vercel dashboard: Settings → Domains
2. Add your domain
3. Update your domain registrar DNS records

### Option 2: Netlify (Free Alternative)

#### Setup:
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click **"New site from Git"**
4. Connect GitHub
5. Select repository
6. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
7. Click **"Deploy site"**

### Option 3: Manual Deployment

#### Build:
```bash
npm run build
```

Creates optimized `dist/` folder

#### Deploy to Any Hosting:
- Upload `dist/` contents to your hosting (FTP, SSH, etc.)
- Configure redirects for SPA routing (if needed)

**Example nginx config:**
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### Option 4: GitHub Pages

```bash
# Update vite.config.js
export default {
  base: '/portfolio/', // if repo is 'portfolio'
  // ...
}

# Build
npm run build

# Deploy
cd dist
git init
git add .
git commit -m "Deploy"
git branch -M gh-pages
git push -u origin gh-pages
```

---

## Development Workflow

### Hot Reload (Automatic)
Changes save instantly while dev server is running:
```bash
npm run dev
```

### Build Preview
```bash
npm run build
npm run preview
```

Opens locally built version at `http://localhost:4173`

### Code Quality
```bash
npm run lint
```

---

## Troubleshooting

### ❌ "npm ERR! Unable to resolve dependency"

**Solution:**
```bash
rm package-lock.json
npm cache clean --force
npm install
```

### ❌ Images not showing

**Check:**
1. File exists at `src/assets/image.jpg`
2. Path is correct in component
3. File format is supported (jpg, png, webp, gif)
4. File size < 5MB

### ❌ Dark mode not working

**Solution:**
1. Clear browser cache/localStorage
2. Check: `localStorage.getItem('theme')`
3. Verify Tailwind config has `darkMode: 'class'`

### ❌ Animations not smooth on mobile

**Solution:**
1. Enable GPU acceleration in browser
2. Reduce animation complexity for mobile (optional)
3. Check device performance

### ❌ Build fails

**Debug:**
```bash
npm run build -- --debug
```

**Common causes:**
- Missing dependencies → run `npm install`
- Invalid syntax → check error message
- Large bundle → optimize images

### ❌ Deployment URL shows blank/errors

**Check:**
1. `dist/` folder built correctly
2. All assets included
3. Base path correct in `vite.config.js`
4. Environment variables set

---

## Performance Optimization

### Images
```bash
# Compress images
# Use tools: ImageOptim, TinyPNG, or ImageClickSquare
```

### Bundle Size
```bash
npm run build -- --analyze
```

### Code Splitting
Already configured in Vite + React

---

## Security Checklist

- [ ] No sensitive data in code
- [ ] Environment variables not committed
- [ ] Contact form uses backend (CORS-safe)
- [ ] External links use `rel="noopener noreferrer"`
- [ ] HTTPS enforced on production

---

## Useful Commands Reference

```bash
# Development
npm run dev              # Start dev server
npm run preview          # Preview build locally

# Production
npm run build            # Build for production
npm run build -- --watch # Watch mode build

# Quality
npm run lint             # Check code quality
npm run lint -- --fix    # Auto-fix linting

# Cleanup
npm cache clean          # Clean npm cache
rm -rf node_modules      # Remove dependencies
```

---

## Additional Resources

- **React**: https://react.dev
- **Vite**: https://vitejs.dev
- **Tailwind**: https://tailwindcss.com
- **Framer Motion**: https://framer.com/motion
- **Deployment Docs**:
  - Vercel: https://vercel.com/docs
  - Netlify: https://netlify.com/support
  - GitHub Pages: https://pages.github.com

---

## Support & Help

**Getting stuck?**
1. Check Troubleshooting section above
2. Check component documentation in code comments
3. Review error messages carefully
4. Clear cache and reinstall dependencies

**Have questions?**
- GitHub Issues: https://github.com/sudhakar/portfolio/issues
- Email: sudhakar20041027@gmail.com

---

**Happy Building! 🎉**

Last Updated: March 2026
