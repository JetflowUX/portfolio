# ⚡ Quick Reference Guide

## 🚀 Common Commands

```bash
# Development
npm run dev              # Start dev server (http://localhost:5173)
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Run ESLint

# Deployment
vercel                   # Deploy to Vercel
netlify deploy --prod    # Deploy to Netlify
npm run deploy           # Deploy to GitHub Pages (after setup)
```

---

## 📝 Quick Customization Checklist

### Must Update Before Launch
- [ ] Email in `Contact.tsx` (line 11)
- [ ] Twitter handle in `Contact.tsx` (line 18)
- [ ] LinkedIn URL in `Contact.tsx` (line 25)
- [ ] Projects in `Projects.tsx` (lines 14-60)
- [ ] Timeline events in `Timeline.tsx` (lines 14-50)
- [ ] Skills in `Skills.tsx` (lines 11-20)
- [ ] About highlights in `About.tsx` (lines 9-35)
- [ ] Meta tags in `index.html` (lines 9-28)

### Optional Updates
- [ ] Color scheme in `index.css` (lines 3-15)
- [ ] Logo text in `Navbar.tsx` (line 42)
- [ ] Footer text in `Contact.tsx` (lines 95-100)
- [ ] Hero headline in `Hero.tsx` (lines 24-30)

---

## 🎨 Color Variables

```css
/* Primary Colors */
--electric-blue: #00d4ff
--violet: #a855f7
--cyan: #06b6d4
--neon-green: #10b981
--deep-purple: #7c3aed

/* Backgrounds */
--dark-bg: #0a0a0f
--darker-bg: #050508

/* Text */
--text-primary: #ffffff
--text-secondary: #a0a0b0
```

---

## 📁 File Locations

| What to Update | File Location |
|----------------|---------------|
| Contact Info | `src/components/Contact.tsx` |
| Projects | `src/components/Projects.tsx` |
| Skills | `src/components/Skills.tsx` |
| Timeline | `src/components/Timeline.tsx` |
| About Me | `src/components/About.tsx` |
| Hero Text | `src/components/Hero.tsx` |
| SEO Tags | `index.html` |
| Colors | `src/index.css` |
| Logo | `src/components/Navbar.tsx` |

---

## 🔧 Common Fixes

### Issue: Blank page
```bash
# Check console for errors
# Verify build completed: npm run build
# Clear cache: rm -rf node_modules && npm install
```

### Issue: 3D not rendering
```typescript
// Reduce particles in Hero3D.tsx
const count = 500; // Instead of 1000
```

### Issue: Slow on mobile
```typescript
// In Hero3D.tsx, add:
const isMobile = window.innerWidth < 768;
const count = isMobile ? 300 : 1000;
```

---

## 📱 Testing URLs

```bash
# Local development
http://localhost:5173/

# After deployment (examples)
https://your-site.vercel.app
https://your-site.netlify.app
https://yourusername.github.io/repo-name
```

---

## 🎯 Performance Tips

1. **Optimize Images**: Use WebP format, compress before adding
2. **Reduce Particles**: Lower count on mobile devices
3. **Code Splitting**: Already configured in Vite
4. **Lazy Loading**: Consider for heavy components
5. **CDN**: Automatic with Vercel/Netlify

---

## 🌐 Deployment Platforms

| Platform | Command | Time | Difficulty |
|----------|---------|------|------------|
| Vercel | `vercel` | 2 min | ⭐ Easy |
| Netlify | `netlify deploy --prod` | 3 min | ⭐ Easy |
| GitHub Pages | `npm run deploy` | 5 min | ⭐⭐ Medium |
| Cloudflare | Via dashboard | 5 min | ⭐⭐ Medium |

---

## 📊 Analytics Setup

### Google Analytics
Add to `index.html` before `</head>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Plausible (Privacy-friendly)
```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

---

## 🎨 Icon Resources

- Emojis: Built-in (already used)
- React Icons: `npm install react-icons`
- Font Awesome: `npm install @fortawesome/react-fontawesome`
- Lucide: `npm install lucide-react`

---

## 🔗 Useful Links

- [Vite Docs](https://vitejs.dev/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Framer Motion](https://www.framer.com/motion/)
- [Three.js](https://threejs.org/)
- [Vercel Docs](https://vercel.com/docs)

---

## 💡 Pro Tips

1. **Test Early**: Check on mobile before deploying
2. **Version Control**: Commit often, push to GitHub
3. **Backup**: Keep a copy of original files
4. **Document Changes**: Note what you customize
5. **Ask for Feedback**: Share with peers before launch

---

## 🆘 Emergency Fixes

### Site won't build
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Git issues
```bash
git status
git add .
git commit -m "Your message"
git push origin main
```

### Port already in use
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
npm run dev
```

---

## 📞 Getting Help

1. Check error messages in console
2. Review documentation files
3. Search error on Google/Stack Overflow
4. Check GitHub issues for dependencies
5. Ask in developer communities

---

**Keep this guide handy for quick reference!** 📌
