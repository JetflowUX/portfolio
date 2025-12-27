# 🚀 Deployment Guide

This guide covers multiple deployment options for your Web3-inspired portfolio.

## 📋 Pre-Deployment Checklist

Before deploying, ensure you've:
- [ ] Updated all personal information
- [ ] Tested the site locally (`npm run dev`)
- [ ] Built the production version (`npm run build`)
- [ ] Checked for console errors
- [ ] Tested on mobile devices
- [ ] Verified all links work
- [ ] Optimized images (if any)
- [ ] Updated SEO meta tags

## 🌐 Deployment Options

### Option 1: Vercel (Recommended) ⭐

**Why Vercel?**
- Zero configuration
- Automatic HTTPS
- Global CDN
- Instant deployments
- Perfect for React/Vite projects

**Steps:**

1. **Install Vercel CLI** (optional)
   ```bash
   npm i -g vercel
   ```

2. **Deploy via CLI**
   ```bash
   # Login to Vercel
   vercel login
   
   # Deploy
   vercel
   
   # Follow the prompts:
   # - Set up and deploy? Yes
   # - Which scope? Your account
   # - Link to existing project? No
   # - Project name? (default or custom)
   # - Directory? ./
   # - Override settings? No
   ```

3. **Deploy via GitHub** (Easier)
   - Push your code to GitHub
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Done! ✨

**Custom Domain:**
```bash
# Add custom domain
vercel domains add yourdomain.com
```

**Environment Variables:**
If you add any API keys later:
- Go to Project Settings → Environment Variables
- Add your variables
- Redeploy

---

### Option 2: Netlify

**Steps:**

1. **Via Netlify CLI**
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli
   
   # Login
   netlify login
   
   # Deploy
   netlify deploy --prod
   
   # Build directory: dist
   ```

2. **Via Netlify UI** (Easier)
   - Push code to GitHub
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub
   - Select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

**Custom Domain:**
- Site settings → Domain management → Add custom domain

**Create `netlify.toml`** (optional):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### Option 3: GitHub Pages

**Steps:**

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update `package.json`**
   ```json
   {
     "homepage": "https://yourusername.github.io/repository-name",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update `vite.config.ts`**
   ```typescript
   export default defineConfig({
     plugins: [react()],
     base: '/repository-name/', // Add this line
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from branch
   - Branch: gh-pages
   - Save

**Custom Domain:**
- Add `CNAME` file in `public/` folder with your domain
- Configure DNS settings with your domain provider

---

### Option 4: Cloudflare Pages

**Steps:**

1. **Via Cloudflare Dashboard**
   - Push code to GitHub
   - Go to [Cloudflare Pages](https://pages.cloudflare.com)
   - Click "Create a project"
   - Connect to GitHub
   - Select repository
   - Build settings:
     - Framework preset: Vite
     - Build command: `npm run build`
     - Build output: `dist`
   - Click "Save and Deploy"

**Benefits:**
- Free SSL
- Global CDN
- DDoS protection
- Fast performance

---

### Option 5: AWS Amplify

**Steps:**

1. **Via AWS Console**
   - Go to AWS Amplify Console
   - Click "New app" → "Host web app"
   - Connect to GitHub
   - Select repository
   - Build settings (auto-detected for Vite)
   - Review and deploy

2. **Via Amplify CLI**
   ```bash
   # Install Amplify CLI
   npm install -g @aws-amplify/cli
   
   # Configure
   amplify configure
   
   # Initialize
   amplify init
   
   # Add hosting
   amplify add hosting
   
   # Publish
   amplify publish
   ```

---

## 🔧 Build Optimization

Before deploying, optimize your build:

### 1. Analyze Bundle Size
```bash
npm run build -- --mode analyze
```

### 2. Environment Variables
Create `.env.production`:
```env
VITE_API_URL=https://api.yoursite.com
```

### 3. Optimize Vite Config
Update `vite.config.ts`:
```typescript
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
          'animation-vendor': ['framer-motion', 'gsap'],
        },
      },
    },
  },
})
```

---

## 🌍 Custom Domain Setup

### DNS Configuration

For most providers (Vercel, Netlify, etc.):

**A Records:**
```
Type: A
Name: @
Value: [Provider's IP]
```

**CNAME Record:**
```
Type: CNAME
Name: www
Value: [your-site].vercel.app
```

### SSL Certificate
All recommended platforms provide free SSL automatically.

---

## 📊 Post-Deployment

### 1. Performance Testing
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

### 2. SEO Verification
- [Google Search Console](https://search.google.com/search-console)
- Submit sitemap (if created)
- Verify meta tags with [Meta Tags Checker](https://metatags.io/)

### 3. Analytics Setup

**Google Analytics:**
Add to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

**Plausible Analytics** (Privacy-friendly):
```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

### 4. Monitoring
- Set up uptime monitoring ([UptimeRobot](https://uptimerobot.com/))
- Enable error tracking ([Sentry](https://sentry.io/))

---

## 🔄 Continuous Deployment

### Automatic Deployments

**Vercel/Netlify:**
- Automatically deploys on every push to main branch
- Preview deployments for pull requests

**GitHub Actions** (for GitHub Pages):
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

## 🐛 Troubleshooting

### Issue: Blank page after deployment
**Solution:**
- Check browser console for errors
- Verify `base` path in `vite.config.ts`
- Ensure all assets are in `public/` folder

### Issue: 404 on refresh
**Solution:**
- Add redirect rules (see platform-specific sections above)
- For Vercel: `vercel.json` already configured
- For Netlify: Add `_redirects` file in `public/`:
  ```
  /*    /index.html   200
  ```

### Issue: Slow load times
**Solution:**
- Enable compression (gzip/brotli)
- Optimize images
- Reduce particle count in Three.js scene
- Use code splitting

### Issue: Three.js not rendering
**Solution:**
- Check WebGL support in browser
- Verify Three.js imports
- Check console for WebGL errors

---

## 📱 Mobile Optimization

Ensure mobile performance:
```typescript
// Reduce particles on mobile
const isMobile = window.innerWidth < 768;
const particleCount = isMobile ? 300 : 1000;
```

---

## ✅ Deployment Comparison

| Platform | Ease | Speed | Free Tier | Custom Domain | SSL |
|----------|------|-------|-----------|---------------|-----|
| Vercel | ⭐⭐⭐⭐⭐ | ⚡⚡⚡ | Yes | Yes | Yes |
| Netlify | ⭐⭐⭐⭐⭐ | ⚡⚡⚡ | Yes | Yes | Yes |
| GitHub Pages | ⭐⭐⭐⭐ | ⚡⚡ | Yes | Yes | Yes |
| Cloudflare | ⭐⭐⭐⭐ | ⚡⚡⚡ | Yes | Yes | Yes |
| AWS Amplify | ⭐⭐⭐ | ⚡⚡⚡ | Limited | Yes | Yes |

---

## 🎯 Recommended: Vercel

For this portfolio, **Vercel** is recommended because:
- Zero configuration needed
- Optimized for React/Vite
- Automatic HTTPS and CDN
- Great developer experience
- Free for personal projects

---

**Ready to deploy? Choose your platform and follow the steps above!** 🚀
