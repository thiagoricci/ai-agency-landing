# Contact Section Implementation Plan

## Overview

Create a distinctive contact form section below the NeuralCTA component with name, email, and message fields.

## Design Direction

**Aesthetic**: Futuristic, glass-morphism with subtle gradients and motion animations
**Tone**: Professional yet avant-garde, matching the existing Neural Inc. brand

## Component Structure

### ContactForm Component (`components/ContactForm.tsx`)

#### Visual Elements

1. **Container Section**

   - Full-width section with deep-space background (#030014)
   - Subtle gradient mesh background for depth
   - Noise overlay for texture
   - Padding: py-24 (96px top/bottom)

2. **Form Container**

   - Glass card effect (bg-white/5, backdrop-blur-md, border-white/10)
   - Rounded corners (rounded-2xl)
   - Max width: max-w-2xl (672px)
   - Centered layout
   - Subtle glow effect on hover

3. **Header**

   - Animated badge: "GET IN TOUCH" with pulsing dot
   - Headline: "Let's Build Something Extraordinary"
   - Subtext: "Share your vision and we'll make it reality"
   - Motion entrance animations (staggered)

4. **Form Fields**

   - **Name Field**: Full width, floating label style
   - **Email Field**: Full width, floating label style
   - **Message Field**: Full width, textarea with floating label
   - Each field has:
     - Glass input background (bg-white/5)
     - Border transition on focus (border-white/10 → border-electric-violet)
     - Glow effect on focus
     - Motion animation on mount

5. **Submit Button**

   - Full width
   - Gradient background (electric-violet to electric-cyan)
   - Hover: scale effect, glow intensifies
   - Tap: scale down
   - Arrow icon on hover
   - Loading state animation

6. **Success Message**
   - Hidden by default
   - Reveals on form submission
   - Checkmark animation
   - "Message sent successfully" text

#### Technical Implementation

**Imports:**

```typescript
"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
```

**State Management:**

```typescript
const [formData, setFormData] = useState({
  name: "",
  email: "",
  message: "",
});
const [isSubmitting, setIsSubmitting] = useState(false);
const [isSuccess, setIsSuccess] = useState(false);
```

**Motion Variants:**

```typescript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};
```

**Form Handler:**

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1500));
  setIsSubmitting(false);
  setIsSuccess(true);
  // Reset form after delay
  setTimeout(() => {
    setIsSuccess(false);
    setFormData({ name: "", email: "", message: "" });
  }, 3000);
};
```

## Integration Steps

### 1. Create ContactForm Component

- File: `components/ContactForm.tsx`
- Implement all visual elements and functionality
- Use Motion for all animations
- Match existing design system (colors, typography, effects)

### 2. Update page.tsx

- Import ContactForm component
- Add it after NeuralCTA section
- Maintain proper spacing and flow

### 3. Test in Browser

- Verify form renders correctly
- Test all animations
- Check responsive behavior
- Ensure smooth scroll to section

## Design Details

### Color Palette

- Background: `#030014` (deep-space)
- Input background: `rgba(255, 255, 255, 0.05)`
- Input border: `rgba(255, 255, 255, 0.1)`
- Focus border: `#8b5cf6` (electric-violet)
- Button gradient: `#8b5cf6` → `#06b6d4`
- Text: White (primary), zinc-400 (secondary)

### Typography

- Headline: Bold, tracking-tighter
- Labels: Mono font, uppercase, tracking-widest
- Input text: Sans-serif, white
- Button: Bold

### Spacing

- Section padding: py-24
- Form padding: p-8 md:p-12
- Field gap: gap-6
- Button margin-top: mt-8

### Effects

- Glass: `bg-white/5 backdrop-blur-md border-white/10`
- Glow: `shadow-glow-blue` on focus
- Gradient mesh: Radial gradient background
- Noise: Inherited from global overlay

## Responsive Design

- Mobile: Full width, smaller padding
- Tablet: Max-w-xl
- Desktop: Max-w-2xl
- Input fields: Full width on all screens

## Accessibility

- Proper labels for all inputs
- Focus states visible
- Keyboard navigation support
- ARIA attributes where needed
- Loading state communicated

## File Structure

```
components/
├── ContactForm.tsx (NEW)
app/
├── page.tsx (UPDATE)
```
