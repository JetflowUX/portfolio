# 🎨 Customization Guide

This guide will help you personalize the portfolio to match your information and style preferences.

## 📝 Quick Start Checklist

- [ ] Update personal information in Contact section
- [ ] Replace projects with your own work
- [ ] Customize timeline with your journey
- [ ] Update skills to match your expertise
- [ ] Modify About section highlights
- [ ] Update SEO meta tags
- [ ] Change color scheme (optional)
- [ ] Add your own images/assets

## 1. Personal Information

### Contact Details
**File**: `src/components/Contact.tsx`

```typescript
const socialLinks = [
  {
    name: 'Email',
    icon: '📧',
    handle: 'your.email@example.com',  // ← Change this
    link: 'mailto:your.email@example.com',  // ← Change this
    gradient: 'linear-gradient(135deg, #00d4ff, #a855f7)'
  },
  {
    name: 'Twitter/X',
    icon: '𝕏',
    handle: '@yourhandle',  // ← Change this
    link: 'https://twitter.com/yourhandle',  // ← Change this
    gradient: 'linear-gradient(135deg, #a855f7, #06b6d4)'
  },
  // ... update other links
];
```

## 2. Projects Section

**File**: `src/components/Projects.tsx`

Replace the entire `projects` array with your own projects:

```typescript
const projects: Project[] = [
  {
    id: 1,
    title: 'Your Project Name',  // ← Your project title
    category: 'Category • Tags',  // ← Project category
    description: 'Brief description of your project...',  // ← Description
    tags: ['Tag1', 'Tag2', 'Tag3'],  // ← Technology tags
    gradient: 'linear-gradient(135deg, #00d4ff, #a855f7)',
    icon: '🚀'  // ← Choose an emoji icon
  },
  // Add more projects...
];
```

### Icon Options
Choose from these emojis or use your own:
- 🚀 🎨 🤖 💡 ⚡ 🔥 💻 📱 🌐 ⛓️ 🎮 📊 🔐 🎯 ✨

## 3. About Section

**File**: `src/components/About.tsx`

Update the highlights array:

```typescript
const highlights = [
  {
    icon: '🎨',  // ← Choose icon
    title: 'Your Title',  // ← Your role/expertise
    description: 'Your description here',  // ← Brief description
    gradient: 'linear-gradient(135deg, #00d4ff, #a855f7)'
  },
  // ... 3-4 highlights work best
];
```

Update the bio section:

```typescript
<p>
  I'm a <strong>your role</strong> and{' '}
  <strong>your other role</strong> based in [Location], passionate about 
  [your passion].
</p>
```

## 4. Timeline/Journey

**File**: `src/components/Timeline.tsx`

Update your professional journey:

```typescript
const events: TimelineEvent[] = [
  {
    year: '2020',  // ← Year
    title: 'Your Milestone',  // ← Event title
    description: 'What happened during this period...',  // ← Description
    icon: '📚',  // ← Icon
    gradient: 'linear-gradient(135deg, #00d4ff, #a855f7)'
  },
  // Add 4-6 events for best visual balance
];
```

## 5. Skills Section

**File**: `src/components/Skills.tsx`

Update your skills:

```typescript
const skills: Skill[] = [
  { 
    name: 'Your Skill',  // ← Skill name
    icon: '🎨',  // ← Icon
    category: 'Category'  // ← Design/Development/Technology
  },
  // Add 6-10 skills for optimal orbital layout
];
```

Update skill categories:

```typescript
<div className="category-card glass">
  <h3>Your Category</h3>
  <p>List of skills in this category</p>
</div>
```

## 6. Hero Section

**File**: `src/components/Hero.tsx`

Update the main headline:

```typescript
<h1 className="hero-title">
  Your Main Headline{' '}
  <span className="gradient-text">
    With Highlighted Text
  </span>
</h1>

<p className="hero-subtitle">
  Your subtitle • Key points • About you
</p>
```

## 7. SEO & Meta Tags

**File**: `index.html`

Update all meta tags:

```html
<title>Your Name | Your Title</title>
<meta name="description" content="Your professional description..." />
<meta name="keywords" content="Your, Keywords, Here" />
<meta name="author" content="Your Name" />

<!-- Social Media -->
<meta property="og:title" content="Your Name | Your Title" />
<meta property="og:description" content="Your description" />
<meta name="twitter:title" content="Your Name | Your Title" />
```

## 8. Color Customization (Optional)

**File**: `src/index.css`

Change the color scheme by updating CSS variables:

```css
:root {
  /* Primary Colors - Change these */
  --electric-blue: #00d4ff;    /* Main accent color */
  --violet: #a855f7;           /* Secondary accent */
  --cyan: #06b6d4;             /* Tertiary accent */
  --neon-green: #10b981;       /* Success/highlight */
  --deep-purple: #7c3aed;      /* Alternative accent */
  
  /* Background Colors */
  --dark-bg: #0a0a0f;          /* Main background */
  --darker-bg: #050508;        /* Darker sections */
  
  /* Text Colors */
  --text-primary: #ffffff;     /* Main text */
  --text-secondary: #a0a0b0;   /* Secondary text */
}
```

### Pre-made Color Schemes

**Cyberpunk Purple**:
```css
--electric-blue: #ff00ff;
--violet: #9d00ff;
--cyan: #00ffff;
--neon-green: #39ff14;
```

**Ocean Blue**:
```css
--electric-blue: #00d4ff;
--violet: #0066ff;
--cyan: #00ffff;
--neon-green: #00ff88;
```

**Sunset Orange**:
```css
--electric-blue: #ff6b35;
--violet: #ff006e;
--cyan: #ffbe0b;
--neon-green: #8338ec;
```

## 9. Navbar Logo

**File**: `src/components/Navbar.tsx`

Update the logo text:

```typescript
<a href="#" className="logo gradient-text">
  Your Name  {/* ← Change this */}
</a>
```

## 10. Footer

**File**: `src/components/Contact.tsx`

Update footer text:

```typescript
<p className="footer-text">
  Designed & Built with <span className="gradient-text">passion</span> in [Your Location] 🌍
</p>
<p className="footer-copyright">
  © 2024 Your Name • Your tagline
</p>
```

## 🎯 Pro Tips

1. **Keep it Concise**: Short, impactful descriptions work better than long paragraphs
2. **Consistent Icons**: Use emojis consistently across sections
3. **Test Responsiveness**: Check on mobile, tablet, and desktop
4. **Optimize Images**: If you add images, compress them first
5. **Update Regularly**: Keep your projects and timeline current

## 🔧 Advanced Customization

### Add New Sections
1. Create a new component in `src/components/`
2. Import and add to `App.tsx`
3. Add navigation link in `Navbar.tsx`

### Modify 3D Elements
Edit `src/components/Hero3D.tsx` to:
- Change particle count
- Modify colors
- Adjust animation speed
- Change geometry shapes

### Animation Timing
Adjust delays in Framer Motion components:
```typescript
transition={{ duration: 0.6, delay: 0.2 }}
//                              ↑ Adjust this
```

## 📱 Testing Checklist

After customization:
- [ ] All links work correctly
- [ ] Text is readable on all backgrounds
- [ ] Animations are smooth
- [ ] Mobile menu functions properly
- [ ] All sections scroll correctly
- [ ] SEO tags are updated
- [ ] No console errors
- [ ] Images load properly

## 🆘 Common Issues

**Issue**: 3D scene not rendering
- **Fix**: Check browser WebGL support, update graphics drivers

**Issue**: Animations laggy
- **Fix**: Reduce particle count in Hero3D.tsx

**Issue**: Text too small on mobile
- **Fix**: Adjust `clamp()` values in CSS

**Issue**: Colors look different
- **Fix**: Check monitor color profile, test on multiple devices

---

Need help? Check the main README.md or create an issue on GitHub!
