# AI Agency Landing Page - Implementation Plan

## Project Overview

Build a sophisticated, high-performance landing page for an AI Agency using Next.js (App Router), Motion.dev animations, and Tailwind CSS. The aesthetic is "Dark Mode Lux" with deep charcoals, glowing gradients, glassmorphism, and intelligent motion.

## Design System Specifications

### Color Palette

- **Primary Background**: `#030014` (Deep Space Blue)
- **Secondary Background**: `#09090b` (Zinc-950)
- **Accent Gradient**: Electric Violet (`#8b5cf6`) to Cyan (`#06b6d4`)
- **Text**: White (`#ffffff`) for headings, Zinc-400 (`#a1a1aa`) for body
- **Borders**: White/10 (`rgba(255,255,255,0.1)`)

### Typography

- **Headings**: Inter or Switzer (geometric sans-serif)
- **Labels/Tags**: JetBrains Mono (monospace for technical feel)
- **Sizes**:
  - Hero: 5xl (mobile) → 7xl (desktop)
  - Section headings: 3xl → 4xl
  - Body: lg (18px)

### Visual Effects

- **Noise Texture**: Subtle overlay for depth
- **Spotlight Gradients**: Follow cursor movement
- **Glassmorphism**: Backdrop blur with semi-transparent backgrounds
- **Grid Pattern**: Subtle background texture with fade mask

## Page Structure & Components

### 1. Hero Section

**Purpose**: Immediate visual impact and value proposition
**Features**:

- Mouse-tracking spotlight effect
- Staggered text entry with blur removal
- Gradient text for key phrases
- CTA button with hover glow
- Grid pattern background

**Motion Strategy**:

- `staggerChildren` for sequential element reveal
- `useMouseMove` for spotlight positioning
- Initial state: opacity 0, y 20, blur 10px
- Final state: opacity 1, y 0, blur 0px

### 2. Logo Marquee Section

**Purpose**: Social proof and trust indicators
**Features**:

- Infinite horizontal scroll
- Smooth, non-stopping loop
- Company logos (placeholder SVGs)
- Reduced opacity for subtle effect

**Motion Strategy**:

- `animate` with x-translation
- Seamless loop using duplicate content
- Constant speed regardless of scroll position

### 3. Bento Grid Features

**Purpose**: Showcase capabilities in modern grid layout
**Features**:

- 4 cards in asymmetric grid (2-1-1-2 layout)
- Hover spotlight effect on each card
- Border reveal on hover
- Subtle scale press effect
- Gradient backgrounds for variety

**Motion Strategy**:

- `whileInView` for entrance animations
- `whileHover` for interactive feedback
- `layout` prop for smooth transitions
- Staggered delays (0.1s per card)

### 4. Scroll Reveal Narrative

**Purpose**: Engaging storytelling through scrollytelling
**Features**:

- 6 lines of text that illuminate on scroll
- Each line has independent scroll trigger
- Blur effect at edges of viewport
- Large typography (4xl → 6xl)

**Motion Strategy**:

- `useScroll` hook for scroll progress tracking
- `useTransform` to map scroll to opacity and blur
- Offset: ["start end", "end start"]
- Opacity: [0.1, 1, 0.1] based on scroll position
- Blur: ["4px", "0px", "4px"]

### 5. Process Section

**Purpose**: Explain how the agency works
**Features**:

- Sticky parallax cards
- Cards stack on top of each other
- Scale and y-position transforms
- Step indicators

**Motion Strategy**:

- `sticky` positioning
- `useTransform` for scale and y-axis movement
- Progressive reveal as user scrolls

### 6. CTA Section

**Purpose**: Final conversion push
**Features**:

- Intense gradient mesh background
- Pulsing animation
- Strong headline and CTA button
- Email capture form (optional)

**Motion Strategy**:

- `animate` for continuous pulse
- Opacity and scale oscillation
- Gradient mesh movement

## Technical Architecture

### Project Structure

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
│   ├── Process.tsx         # Process steps
│   ├── CTA.tsx             # Call-to-action
│   └── ui/
│       ├── Spotlight.tsx   # Reusable spotlight effect
│       └── GlassCard.tsx   # Glassmorphism card wrapper
├── lib/
│   ├── utils.ts            # Utility functions (cn)
│   └── motion.ts           # Motion configuration
└── public/
    ├── grid.svg            # Grid pattern
    └── noise.png           # Noise texture
```

### Dependencies

```json
{
  "dependencies": {
    "motion": "^11.0.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0",
    "@studio-freight/react-lenis": "^0.0.45",
    "next": "^14.1.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  }
}
```

### Tailwind Configuration

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        "deep-space": "#030014",
        "zinc-950": "#09090b",
        "electric-violet": "#8b5cf6",
        "electric-cyan": "#06b6d4",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
};
```

## Performance Optimization

### Animation Best Practices

1. **Animate transform and opacity only** - Avoid width, height, top, left
2. **Use `will-change` sparingly** - Only for complex animations
3. **Reduce motion preference** - Wrap heavy animations in `useReducedMotion()` check
4. **Viewport optimization** - Use `viewport={{ once: true }}` for entrance animations
5. **GPU acceleration** - Use `transform3d` for hardware acceleration

### Accessibility

- Implement `useReducedMotion()` for users who prefer reduced motion
- Ensure keyboard navigation works for all interactive elements
- Provide sufficient color contrast (WCAG AA minimum)
- Add ARIA labels where necessary

### Smooth Scroll Integration

```tsx
import { ReactLenis } from "@studio-freight/react-lenis";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReactLenis root>{children}</ReactLenis>
      </body>
    </html>
  );
}
```

## Implementation Order

### Phase 1: Foundation

1. Initialize Next.js project with App Router
2. Install dependencies (motion, clsx, tailwind-merge, react-lenis)
3. Configure Tailwind CSS with custom design system
4. Create utility functions (cn helper)
5. Set up base layout with Lenis wrapper

### Phase 2: Core Components

6. Create reusable Spotlight component
7. Create GlassCard wrapper component
8. Implement Hero section with spotlight effect
9. Implement Logo Marquee section

### Phase 3: Advanced Features

10. Implement Bento Grid with hover effects
11. Implement Scroll Reveal Narrative
12. Implement Process section with parallax
13. Implement CTA section with gradient mesh

### Phase 4: Polish

14. Add noise texture overlay
15. Create grid pattern SVG asset
16. Implement accessibility features
17. Optimize animations for performance
18. Test responsive behavior
19. Final review and adjustments

## Key Technical Decisions

### Why Motion.dev?

- Modern, performant animation library
- Built-in hooks for scroll-linked animations
- Excellent TypeScript support
- Smaller bundle size than Framer Motion
- Active development and community

### Why Lenis Smooth Scroll?

- Significantly improves scroll-linked animation feel
- Eliminates jitter in scrollYProgress values
- Lightweight and performant
- Easy integration with Next.js

### Why Tailwind CSS?

- Rapid development with utility classes
- Easy customization through config
- Excellent dark mode support
- Built-in responsive design utilities

## Success Criteria

✅ All animations run at 60fps+ on modern devices
✅ Reduced motion preference is respected
✅ Page loads in under 2 seconds on 3G
✅ All interactive elements are keyboard accessible
✅ Design matches "Dark Mode Lux" aesthetic specification
✅ Smooth scroll feels premium and polished
✅ All sections are responsive across breakpoints

## Next Steps

Once this plan is approved, switch to Code mode to begin implementation starting with Phase 1: Foundation setup.
