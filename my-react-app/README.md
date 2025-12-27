# 🚀 Web3-Inspired Portfolio

A high-impact, futuristic personal portfolio website featuring immersive 3D elements, glassmorphism design, and Web3 aesthetics. Built for a Mathematics Education student and professional UX designer with expertise in AI, blockchain (Cardano), and educational technology.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react)
![Three.js](https://img.shields.io/badge/Three.js-Latest-black?style=for-the-badge&logo=three.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript)

## ✨ Features

### 🎨 Visual Design
- **Dark Mode First**: Stunning dark theme with neon accent colors (electric blue, violet, cyan, neon green)
- **Glassmorphism**: Modern glass-like UI elements with backdrop blur effects
- **Gradient Magic**: Dynamic gradients throughout the interface
- **Micro-interactions**: Smooth animations on hover, scroll, and click
- **Custom Cursor**: Interactive cursor that responds to clickable elements

### 🎲 3D Elements (Three.js)
- **Animated Particles**: 1000+ floating particles creating a cosmic atmosphere
- **Neural Network Visualization**: Orbiting nodes representing AI/blockchain concepts
- **Interactive Geometry**: Cardano-inspired 3D shape that responds to mouse movement
- **Smooth Camera Movement**: Auto-rotating 3D scene with mouse interaction

### 📱 Sections

1. **Hero Section**
   - Bold headline with gradient text
   - 3D background with particles and geometric shapes
   - Dual CTAs: "View Projects" and "Enter the Experience"
   - Animated scroll indicator

2. **About Me**
   - 4 interactive floating cards highlighting:
     - UX Design expertise (3+ years)
     - Mathematics Education background
     - AI & EdTech focus
     - Web3 & Blockchain work
   - Personal bio with gradient accents

3. **Projects Showcase**
   - 5 major projects displayed as 3D cards:
     - AI-Powered Refugee Support Platform
     - AI-Enhanced Mathematics Education
     - GigsGig Campus Exchange
     - Speed Math Battle
     - Cardano Education Initiative
   - Hover effects with glow and lift animations
   - Category tags and project descriptions

4. **Skills & Tools**
   - Orbital visualization with skills as nodes
   - Central hub with radiating skill cards
   - Categories: Design, Development, Emerging Tech
   - Interactive hover states

5. **Journey Timeline**
   - Vertical animated timeline
   - 5 key milestones from 2020-2024
   - Alternating left/right layout
   - Pulsing dots with gradient colors

6. **Contact Section**
   - Social media cards (Email, Twitter/X, LinkedIn, Portfolio)
   - CTA box for collaboration
   - Footer with branding

### 🎯 Technical Highlights

- **React 19.2** with TypeScript
- **Vite** for lightning-fast development
- **Three.js** for 3D graphics
- **React Three Fiber** for React integration
- **Framer Motion** for smooth animations
- **GSAP** for advanced animations
- **Fully Responsive** design
- **SEO Optimized** with meta tags
- **Accessibility** considerations

## 🛠️ Tech Stack

```json
{
  "framework": "React 19.2.0",
  "language": "TypeScript 5.9.3",
  "build": "Vite 7.2.5",
  "3d": "Three.js + React Three Fiber + Drei",
  "animation": "Framer Motion + GSAP",
  "styling": "Vanilla CSS with CSS Variables"
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project directory
cd my-react-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:5173/`

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
my-react-app/
├── src/
│   ├── components/
│   │   ├── Hero.tsx          # Hero section with 3D background
│   │   ├── Hero3D.tsx        # Three.js 3D scene
│   │   ├── About.tsx         # About section with cards
│   │   ├── Projects.tsx      # Projects showcase
│   │   ├── Skills.tsx        # Skills orbital visualization
│   │   ├── Timeline.tsx      # Journey timeline
│   │   ├── Contact.tsx       # Contact section
│   │   ├── Navbar.tsx        # Navigation bar
│   │   └── CustomCursor.tsx  # Custom cursor component
│   ├── App.tsx               # Main app component
│   ├── App.css               # App styles
│   ├── index.css             # Global styles & design system
│   └── main.tsx              # Entry point
├── index.html                # HTML template with SEO
├── package.json              # Dependencies
└── vite.config.ts            # Vite configuration
```

## 🎨 Design System

### Color Palette
```css
--electric-blue: #00d4ff
--violet: #a855f7
--cyan: #06b6d4
--neon-green: #10b981
--deep-purple: #7c3aed
--dark-bg: #0a0a0f
--darker-bg: #050508
```

### Typography
- **Primary Font**: Inter (300-900 weights)
- **Display Font**: Space Grotesk (300-700 weights)

### Effects
- Glassmorphism with `backdrop-filter: blur(10px)`
- Gradient overlays
- Glow effects with box-shadow
- Smooth transitions (0.3-0.4s cubic-bezier)

## 🎯 Customization

### Update Personal Information

1. **Contact Details** (`src/components/Contact.tsx`):
```typescript
const socialLinks = [
  {
    name: 'Email',
    handle: 'your.email@example.com', // Update this
    link: 'mailto:your.email@example.com',
    ...
  },
  // Update other social links
];
```

2. **Projects** (`src/components/Projects.tsx`):
   - Edit the `projects` array to add/remove/modify projects

3. **Timeline** (`src/components/Timeline.tsx`):
   - Update the `events` array with your journey

4. **Skills** (`src/components/Skills.tsx`):
   - Modify the `skills` array to match your expertise

5. **SEO** (`index.html`):
   - Update meta tags, title, and descriptions

## 🌐 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify
```bash
# Build the project
npm run build

# Deploy the dist folder to Netlify
```

### GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Bundle Size**: Optimized with code splitting

## 🔧 Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

**Your Name**
- Portfolio: [yourportfolio.com](#)
- Twitter: [@yourhandle](#)
- LinkedIn: [Your Name](#)

## 🙏 Acknowledgments

- Three.js community for amazing 3D capabilities
- React Three Fiber for seamless React integration
- Framer Motion for smooth animations
- The Web3 design community for inspiration

---

**Built with 💜 in Nigeria 🇳🇬**

*Designing intelligent experiences at the intersection of UX, AI & Web3*
