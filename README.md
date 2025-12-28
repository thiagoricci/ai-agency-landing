# AI Agency Landing Page

A sophisticated, high-performance landing page for an AI Agency featuring the "Dark Mode Lux" aesthetic with deep charcoals, glowing gradients, glassmorphism, and intelligent motion.

## Features

- **Hero Section**: Mouse-tracking spotlight effect with staggered text animations
- **Logo Marquee**: Infinite horizontal scroll for trusted brands
- **Bento Grid**: Modern asymmetric grid layout with hover effects
- **Scroll Reveal Narrative**: Scrollytelling with text illumination
- **Process Section**: Sticky parallax cards with scale transforms
- **CTA Section**: Pulsing gradient mesh background

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Motion.dev (high-performance animations)
- **Smooth Scroll**: Lenis (premium scroll experience)
- **Fonts**: Inter (headings) + JetBrains Mono (labels)

## Design System

### Colors

- **Primary Background**: `#030014` (Deep Space Blue)
- **Secondary Background**: `#09090b` (Zinc-950)
- **Accent Gradient**: Electric Violet (`#8b5cf6`) to Cyan (`#06b6d4`)

### Typography

- **Headings**: Inter (geometric sans-serif)
- **Labels/Tags**: JetBrains Mono (monospace)

### Visual Effects

- Noise texture overlay for depth
- Spotlight gradients that follow cursor
- Glassmorphism with backdrop blur
- Grid pattern background

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Project Structure

```
/
├── app/
│   ├── layout.tsx          # Root layout with Lenis wrapper
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles and Tailwind
├── components/
│   ├── Hero.tsx            # Hero section with spotlight
│   ├── LogoMarquee.tsx     # Infinite logo scroll
│   ├── BentoGrid.tsx       # Features grid
│   ├── ScrollReveal.tsx    # Narrative section
│   ├── Process.tsx          # Process steps
│   ├── CTA.tsx             # Call-to-action
│   ├── LenisWrapper.tsx     # Smooth scroll wrapper
│   └── ui/
│       ├── Spotlight.tsx      # Reusable spotlight effect
│       └── GlassCard.tsx    # Glassmorphism card wrapper
├── lib/
│   └── utils.ts            # Utility functions (cn)
└── public/
    └── grid.svg            # Grid pattern asset
```

## Performance Optimizations

- **GPU Acceleration**: All animations use transform and opacity only
- **Reduced Motion**: Respects user's motion preferences
- **Viewport Optimization**: Entrance animations trigger once
- **Smooth Scroll**: Lenis eliminates scroll jitter
- **Code Splitting**: Next.js automatic code splitting

## Accessibility

- `useReducedMotion()` checks for users who prefer reduced motion
- Keyboard navigation support for all interactive elements
- Sufficient color contrast (WCAG AA minimum)
- ARIA labels where necessary

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT
