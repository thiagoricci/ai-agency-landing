# Hero Section Mobile Optimization Plan

## Current Issues

### HeroTypewriter.tsx

1. **Main heading too large**: `text-5xl md:text-7xl` (48px on mobile) - causes text overflow and poor readability
2. **Subheading too large**: `text-4xl md:text-6xl` (36px on mobile) - creates cramped layout
3. **Description text**: `text-lg` (18px) - could be smaller for better mobile fit
4. **Cursor height**: Fixed `h-10` (40px) - doesn't scale with text size

### Hero.tsx

1. **Button padding**: `px-5 sm:px-6 md:px-8 py-3 sm:py-3.5` - could be more optimized for mobile
2. **Button text**: `text-sm sm:text-base` - good but could be refined
3. **Badge text**: Already responsive ✓

## Optimization Strategy

### 1. HeroTypewriter Text Sizing

**Main Heading ("Build Systems that")**

- Current: `text-5xl md:text-7xl` (48px → 72px)
- Proposed: `text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl` (30px → 36px → 48px → 60px → 72px)
- Rationale: 30px is much more readable on mobile (375px width), scales up gracefully

**Subheading (Typewriter text)**

- Current: `text-4xl md:text-6xl` (36px → 72px)
- Proposed: `text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl` (24px → 30px → 36px → 48px → 60px)
- Rationale: 24px provides good contrast with main heading while fitting mobile screens

**Description Text**

- Current: `text-lg` (18px)
- Proposed: `text-sm sm:text-base md:text-lg` (14px → 16px → 18px)
- Rationale: 14px is standard mobile body text size, improves readability

**Cursor Height**

- Current: `h-10` (40px)
- Proposed: `h-6 sm:h-8 md:h-10` (24px → 32px → 40px)
- Rationale: Scales proportionally with text size

### 2. Hero Button Optimization

**Button Padding**

- Current: `px-5 sm:px-6 md:px-8 py-3 sm:py-3.5`
- Proposed: `px-4 sm:px-5 md:px-6 lg:px-8 py-2.5 sm:py-3 md:py-3.5`
- Rationale: More compact on mobile (16px horizontal, 10px vertical) while maintaining touch targets

**Button Text Size**

- Current: `text-sm sm:text-base`
- Proposed: Keep as is - already well-optimized
- Rationale: 14px on mobile is appropriate for buttons

**Button Container Gap**

- Current: `gap-3 sm:gap-4`
- Proposed: Keep as is - already responsive
- Rationale: Good spacing for mobile touch targets

**Button Min Height**

- Current: `min-h-[44px]`
- Proposed: Keep as is
- Rationale: Meets WCAG minimum touch target size (44px)

### 3. Badge Optimization

**Badge Text**

- Current: `text-[10px] sm:text-xs md:text-sm`
- Proposed: Keep as is
- Rationale: Already well-optimized for mobile

## Implementation Details

### File: components/HeroTypewriter.tsx

**Changes needed:**

```tsx
// Line 49: Main heading
<h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white mb-4">

// Line 53: Subheading
<h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight mb-6">

// Line 60: Description
<p className="mt-6 text-sm sm:text-base md:text-lg text-zinc-400 max-w-2xl">

// Line 84: Cursor height
className="inline-block h-6 sm:h-8 md:h-10 w-[3px] translate-y-1 bg-cyan-400 ml-1"
```

### File: components/Hero.tsx

**Changes needed:**

```tsx
// Line 68: Primary button
className =
  "w-full sm:w-auto px-4 sm:px-5 md:px-6 lg:px-8 py-2.5 sm:py-3 md:py-3.5 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full font-semibold text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-shadow text-sm sm:text-base min-h-[44px]";

// Line 77: Secondary button
className =
  "w-full sm:w-auto px-4 sm:px-5 md:px-6 lg:px-8 py-2.5 sm:py-3 md:py-3.5 glass rounded-full font-semibold text-white hover:bg-white/10 transition-colors text-sm sm:text-base min-h-[44px]";
```

## Mobile Breakpoints Reference

- **sm**: 640px and up (small tablets, large phones)
- **md**: 768px and up (tablets)
- **lg**: 1024px and up (small laptops)
- **xl**: 1280px and up (desktops)

## Expected Improvements

1. **Better Readability**: Text sizes are appropriate for mobile screens
2. **No Overflow**: Text fits within 375px width (iPhone SE)
3. **Better Visual Hierarchy**: Clear distinction between heading levels
4. **Proper Touch Targets**: Buttons remain at least 44px tall
5. **Consistent Scaling**: Smooth progression across all screen sizes

## Testing Checklist

- [ ] Test on iPhone SE (375px width)
- [ ] Test on iPhone 12/13 (390px width)
- [ ] Test on iPhone 14 Pro Max (430px width)
- [ ] Test on Android devices (various sizes)
- [ ] Verify no horizontal overflow
- [ ] Check text readability
- [ ] Verify button touch targets
- [ ] Test cursor alignment with text
- [ ] Check spacing between elements

## Success Metrics

1. **No horizontal overflow** on any mobile device
2. **Text is readable** without zooming
3. **Buttons are easily tappable** (≥44px height)
4. **Visual hierarchy** is maintained across all screen sizes
5. **Smooth scaling** between breakpoints
