# Standardized Scroll Reveal Implementation Plan

## Problem Statement

The current ScrollReveal component has inconsistent behavior across text lines:

- Phase openers have different animations than regular lines
- Animations trigger based on container position, not viewport center
- Color changes don't align with when text hits the middle of the screen

## Solution Design

### Core Principle

**All text lines behave identically** - no special treatment for phase openers or different phases.

### Scroll Offset Strategy

Change from `['start end', 'end start']` to `['start center', 'end center']`:

- **Progress 0**: Element's top edge hits the viewport center
- **Progress 0.5**: Element is centered in the viewport
- **Progress 1**: Element's bottom edge hits the viewport center

### Animation Timeline (Standardized for All Lines)

```
Progress 0.0 → 0.2: Fade in from below (opacity 0.2 → 1, y 30px → 0)
Progress 0.2 → 0.8: Fully visible and centered (opacity 1, y 0)
Progress 0.8 → 1.0: Fade out upward (opacity 1 → 0.2, y 0 → -30px)
```

### Color Change Strategy

Color changes should trigger at the **center of the viewport** (progress 0.5):

- **Progress 0.0 → 0.4**: White text (approaching center)
- **Progress 0.4 → 0.6**: Transition to phase color (at center)
- **Progress 0.6 → 1.0**: Phase color (leaving center)

### Phase Color Mapping

- Phase 1 (lines 0-7): Red-400 (#f87171)
- Phase 2 (lines 8-15): Amber-400 (#fbbf24)
- Phase 3 (lines 16-23): Emerald-400 (#34d399)
- Phase 4 (lines 24-31): Purple-400 (#a78bfa)

## Implementation Changes

### 1. Remove Phase Opener Logic

Delete `isPhaseOpener` variable and all conditional logic based on it.

### 2. Simplify TextLine Component

- Remove `isLastTwoPhases` logic
- Use consistent timing values for all lines
- Remove special scale and letter-spacing animations for phase openers

### 3. Update Scroll Offset

```typescript
const { scrollYProgress } = useScroll({
  target: containerRef,
  offset: ["start center", "end center"], // Changed from ['start end', 'end start']
});
```

### 4. Standardize Animation Values

```typescript
// Opacity: fade in at start, stay visible, fade out at end
const opacity = useTransform(
  smoothProgress,
  [0, 0.2, 0.8, 1],
  [0.2, 1, 1, 0.2]
);

// Y-axis: move up into view, stay centered, move up out of view
const y = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [30, 0, 0, -30]);

// Blur: clear at center, blurred at edges
const blur = useTransform(
  smoothProgress,
  [0, 0.2, 0.8, 1],
  ["4px", "0px", "0px", "4px"]
);

// Color: white → phase color → white (transition at center)
const textColor = useTransform(
  smoothProgress,
  [0, 0.4, 0.5, 0.6, 1],
  ["#ffffff", "#ffffff", phase.color, phase.color, "#ffffff"]
);
```

### 5. Remove Unnecessary Animations

- Remove scale animation (not needed for standardized behavior)
- Remove letter-spacing animation (not needed for standardized behavior)
- Remove rotation animation (adds unnecessary complexity)

## Benefits

1. **Consistency**: All text lines behave identically
2. **Predictability**: Effects always trigger at viewport center
3. **Simplicity**: Easier to maintain and understand
4. **Performance**: Fewer calculations and transforms
5. **User Experience**: Clear visual feedback when text reaches center

## Testing Checklist

- [ ] All text lines fade in when they reach the center
- [ ] All text lines stay fully visible while centered
- [ ] All text lines fade out when they leave the center
- [ ] Color changes happen exactly when text is centered
- [ ] No visual differences between phase openers and regular lines
- [ ] Smooth scrolling experience with consistent timing
