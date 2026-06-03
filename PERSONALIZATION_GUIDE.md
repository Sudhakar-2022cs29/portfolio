# 📋 Quick Reference & Personalization Checklist

## 🎯 Before Going Live - DO THIS FIRST

### 1. ✅ Personal Information
- [ ] Update name: Search for "Sudhakar" → Replace with your name
- [ ] Update email: `sudhakar20041027@gmail.com` → Your email
- [ ] Update phone: `+91 63814 22721` → Your phone
- [ ] Update location: `Tamil Nadu, India` → Your location
- [ ] Update title: `Aspiring Software Developer` → Your title

### 2. ✅ Social Media Links
Update in `src/data/content.js` and components:
- [ ] GitHub: https://github.com/your-username
- [ ] LinkedIn: https://linkedin.com/in/your-profile
- [ ] Twitter/X: https://twitter.com/your-handle
- [ ] Email: mailto:your@email.com

### 3. ✅ Images
Create `src/assets/` folder with:
- [ ] **profile.jpg** - Your profile photo
- [ ] **project1.jpg** - Smart Garbage Management project screenshot
- [ ] **project2.jpg** - AI Diet Planner screenshot
- [ ] **project3.jpg** - Habit Tracker screenshot

### 4. ✅ Resume
- [ ] Create `public/assets/resume.pdf` with your resume
- [ ] Test download button works

### 5. ✅ Projects
Update each project in `src/data/projects.js`:
- [ ] Project titles
- [ ] Descriptions
- [ ] Technologies used
- [ ] GitHub links
- [ ] Demo links (if available)
- [ ] Status (Completed/In Development)

### 6. ✅ Skills
Update `src/data/skills.js`:
- [ ] Add your programming languages
- [ ] Add frontend technologies
- [ ] Add backend technologies
- [ ] Add databases
- [ ] Add tools you use

### 7. ✅ Education
Update `src/data/content.js`:
- [ ] Degree names
- [ ] Institution names
- [ ] Duration
- [ ] CGPA/Grades

### 8. ✅ About Section
Update `src/data/content.js`:
- [ ] About introduction
- [ ] About description
- [ ] Highlights/interests

---

## 📁 File Locations - Quick Map

```
src/
├── components/
│   ├── Navbar.jsx           → Navigation & theme toggle
│   ├── Hero.jsx             → Welcome section with profile image
│   ├── About.jsx            → About you section
│   ├── Skills.jsx           → Skills with progress bars
│   ├── Projects.jsx         → Project showcase
│   ├── Education.jsx        → Education timeline
│   ├── Contact.jsx          → Contact form & info
│   └── Footer.jsx           → Footer with links
├── data/
│   ├── skills.js            → All skill data
│   ├── projects.js          → All project data
│   └── content.js           → About, education, contact data
├── utils/
│   └── helpers.js           → theme, scroll helpers
├── assets/
│   ├── profile.jpg          → Your profile photo
│   ├── project1.jpg         → Project image 1
│   ├── project2.jpg         → Project image 2
│   └── project3.jpg         → Project image 3
├── App.jsx                  → Main component
├── main.jsx                 → React entry point
└── index.css                → Global styles

tailwind.config.js           → Color scheme & theme
.env.local                   → Environment variables
```

---

## 🔄 Where to Find & Update Common Things

### Change Name
1. `src/components/Navbar.jsx` - Logo text
2. `src/components/Hero.jsx` - Hero title
3. `src/components/Footer.jsx` - Footer text
4. `src/data/content.js` - Contact data
5. `index.html` - Page title & meta tags

### Change Email
1. `src/data/content.js` - `contactData.email`
2. `src/components/Contact.jsx` - Form and email links
3. `src/components/Footer.jsx` - Social links
4. `index.html` - Meta tags

### Change GitHub/LinkedIn
1. `src/data/content.js` - `contactData.social`
2. `src/components/Hero.jsx` - Social buttons
3. `src/components/Contact.jsx` - Contact section
4. `src/components/Footer.jsx` - Footer links

### Change Colors
→ `tailwind.config.js` - Update primary & secondary colors

### Change Typing Text in Hero
→ `src/components/Hero.jsx` - Update `<TypingText text="Sudhakar" />`

### Change Section Headings
→ Each component (Hero, About, Skills, etc.) - `<h1>`, `<h2>` tags

---

## 🎨 Color Customization

**Current Colors:**
- Primary (Indigo): `#6366f1`
- Secondary (Purple): `#a855f7`

**To change colors:**

1. Open `tailwind.config.js`
2. Find the `colors` object
3. Update `primary` and `secondary` color codes

**Easy Color Palettes:**

### Blue + Cyan (Tech)
```javascript
primary: { 500: '#0ea5e9', ... }    // Cyan
secondary: { 500: '#3b82f6', ... }  // Blue
```

### Orange + Red (Energy)
```javascript
primary: { 500: '#f97316', ... }    // Orange
secondary: { 500: '#ef4444', ... }  // Red
```

### Green + Teal (Growth)
```javascript
primary: { 500: '#10b981', ... }    // Green
secondary: { 500: '#14b8a6', ... }  // Teal
```

---

## 📝 Search & Replace Patterns

Use Find & Replace (Ctrl+H in VS Code):

| Find | Replace |
|------|---------|
| `sudhakar20041027@gmail.com` | your@email.com |
| `Sudhakar` | Your Name |
| `MCA Student` | Your Title |
| `+91 63814 22721` | Your Phone |
| `github.com/sudhakar` | github.com/your-username |
| `linkedin.com/in/sudhakar` | linkedin.com/in/your-profile |
| `twitter.com/sudhakar` | twitter.com/your-handle |

---

## 📊 Data Structure Examples

### Adding a Skill
```javascript
// In src/data/skills.js
export const skillsData = {
  languages: [
    { name: 'JavaScript', level: 85 },
    { name: 'Python', level: 80 },
    { name: 'Your Language', level: 75 },  // ADD THIS
  ],
  // ...
}
```

### Adding a Project
```javascript
// In src/data/projects.js
export const projectsData = [
  {
    id: 4,  // New ID
    title: 'Your Project Title',
    description: 'Short description',
    longDescription: 'Detailed description',
    technologies: ['React', 'Node.js'],
    features: ['Feature 1', 'Feature 2'],
    image: '/assets/project4.jpg',
    github: 'https://github.com/your-username/project',
    demo: 'https://project-demo.com',
    status: 'Completed',
  },
  // ... existing projects
]
```

### Adding Education
```javascript
// In src/data/content.js
export const educationData = [
  // ... existing entries
  {
    id: 3,
    degree: 'Your Degree',
    institution: 'Your University',
    duration: '2023 – 2025',
    status: 'Completed',
    description: 'Your description',
    cgpa: '8.5',
  },
]
```

---

## 🚀 Deployment Checklist

### Before Deploying:
- [ ] All images optimized (< 200KB each)
- [ ] No placeholder text remaining
- [ ] All links tested and working
- [ ] Dark mode tested
- [ ] Mobile responsive checked
- [ ] Contact form backend configured
- [ ] SEO meta tags updated
- [ ] Social media links verified

### After Deploying:
- [ ] Visit live URL in incognito mode
- [ ] Test all navigation links
- [ ] Test dark/light mode toggle
- [ ] Test contact form
- [ ] Test social media links
- [ ] Check on mobile device
- [ ] Check Google indexing: `site:your-domain.com`

---

## 📱 Responsive Testing

Test on:
- [ ] Mobile (375px) - iPhone SE
- [ ] Mobile (412px) - Android
- [ ] Tablet (768px) - iPad
- [ ] Desktop (1024px) - Laptop
- [ ] Large (1440px+) - Desktop

**Browser Testing:**
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

---

## 🔐 Security Reminders

✅ **DO:**
- Use environment variables for API URLs
- Validate form input on backend
- Use HTTPS on production
- Keep dependencies updated

❌ **DON'T:**
- Commit `.env.local` file
- Hardcode sensitive data
- Store passwords in code
- Use old/vulnerable dependencies

---

## ⏱️ Estimated Time

- [ ] Copy project: 2 minutes
- [ ] Install dependencies: 3 minutes
- [ ] Add images: 5 minutes
- [ ] Update personal info: 10 minutes
- [ ] Customize colors: 5 minutes
- [ ] Test locally: 10 minutes
- [ ] Deploy: 5 minutes

**Total: ~40 minutes to go live!**

---

## 🎓 Learning Resources

- [React Docs](https://react.dev) - React concepts
- [Vite Docs](https://vitejs.dev) - Build tool
- [Tailwind Docs](https://tailwindcss.com) - CSS framework
- [Framer Motion](https://www.framer.com/motion) - Animations
- [MDN Web Docs](https://developer.mozilla.org) - Web development

---

## 💡 Pro Tips

1. **Version Control**: Commit often with meaningful messages
   ```bash
   git add .
   git commit -m "Update personal information"
   ```

2. **Performance**: Compress images before adding
   - Tools: TinyPNG, ImageOptim, Squoosh

3. **SEO**: Update meta tags in `index.html`

4. **Analytics**: Add Google Analytics/Plausible to `index.html`

5. **Backups**: Push to GitHub regularly

---

## ❓ Common Questions

**Q: Can I add more projects?**
A: Yes! Add to `src/data/projects.js` and add new `projectX.jpg` image.

**Q: Can I remove sections?**
A: Yes! Remove the section from `App.jsx` and corresponding component.

**Q: How do I change fonts?**
A: Edit font in `src/index.css` and `tailwind.config.js`.

**Q: Can I disable dark mode?**
A: Remove theme toggle in `src/components/Navbar.jsx`.

**Q: How do I add a blog?**
A: Create new component and add route (requires routing library).

---

## 🆘 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| npm install fails | `npm cache clean --force` then retry |
| Images not show | Check file path and file exists |
| Styles not applying | Clear cache, restart dev server |
| Build errors | Read error message, check syntax |
| Deployment fails | Check `dist/` folder exists and `public/` assets included |

---

**Ready to go live? Start with the checklist above! 🚀**

Last Updated: March 2026
