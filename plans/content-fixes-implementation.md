# Content Fixes Implementation Plan

## User Preferences Summary

Based on your feedback, here are the decisions made:

| Decision                | Choice                                    |
| ----------------------- | ----------------------------------------- |
| **Company Name**        | NEURAL INC.                               |
| **Logo Marquee**        | Change to "Built With" showing tech stack |
| **Primary CTA**         | Get Started                               |
| **ScrollReveal Length** | Keep 8 sentences (current)                |
| **Messaging Focus**     | AI-powered automation and efficiency      |

---

## Implementation Tasks

### Task 1: Fix Company Name Inconsistency

**File:** [`components/Hero.tsx`](components/Hero.tsx:52)

**Change:**

```tsx
// Before:
<span className="text-xs font-mono text-purple-400">AI-NATIVE AGENCY</span>

// After:
<span className="text-xs font-mono text-purple-400">NEURAL INC.</span>
```

---

### Task 2: Fix Hero Grammar Issue

**File:** [`components/HeroTypewriter.tsx`](components/HeroTypewriter.tsx:50)

**Change:**

```tsx
// Before:
<h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4">
  Built Systems that
</h1>

// After:
<h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4">
  Build Systems that
</h1>
```

---

### Task 3: Update Hero Subheadline

**File:** [`components/HeroTypewriter.tsx`](components/HeroTypewriter.tsx:60-62)

**Change:**

```tsx
// Before:
<p className="mt-6 text-lg text-zinc-400 max-w-2xl">
  We architect neural networks that turn raw data into decisive action.
</p>

// After:
<p className="mt-6 text-lg text-zinc-400 max-w-2xl">
  We architect AI-powered automation systems that streamline operations and drive efficiency.
</p>
```

---

### Task 4: Update Logo Marquee to "Built With"

**File:** [`components/LogoMarquee.tsx`](components/LogoMarquee.tsx:5-12)

**Change:**

```tsx
// Before:
const logos = [
  { name: "OpenAI", color: "#10a37f" },
  { name: "Google", color: "#4285F4" },
  { name: "Microsoft", color: "#00a4ef" },
  { name: "Meta", color: "#0668E1" },
  { name: "Amazon", color: "#FF9900" },
  { name: "Apple", color: "#A2AAAD" },
];

// After:
const logos = [
  { name: "React", color: "#61DAFB" },
  { name: "Next.js", color: "#000000" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "Tailwind", color: "#06B6D4" },
  { name: "Motion", color: "#8B5CF6" },
  { name: "OpenAI", color: "#10A37F" },
];
```

**File:** [`components/LogoMarquee.tsx`](components/LogoMarquee.tsx:18-20)

**Change:**

```tsx
// Before:
<p className="text-center text-sm font-mono text-zinc-500 uppercase tracking-widest">
  Trusted by industry leaders
</p>

// After:
<p className="text-center text-sm font-mono text-zinc-500 uppercase tracking-widest">
  Built With
</p>
```

---

### Task 5: Standardize CTAs to "Get Started"

**File:** [`components/Hero.tsx`](components/Hero.tsx:66-76)

**Change:**

```tsx
// Before:
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="px-8 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full font-semibold text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-shadow"
>
  Explore Services
</motion.button>
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="px-8 py-3 glass rounded-full font-semibold text-white hover:bg-white/10 transition-colors"
>
  Contact Us
</motion.button>

// After:
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="px-8 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full font-semibold text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-shadow"
>
  Get Started
</motion.button>
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="px-8 py-3 glass rounded-full font-semibold text-white hover:bg-white/10 transition-colors"
>
  Learn More
</motion.button>
```

**File:** [`components/NeuralCTA.tsx`](components/NeuralCTA.tsx:100-102)

**Change:**

```tsx
// Before:
<span className="relative z-10 flex items-center gap-2">
    START PROJECT
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
        <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
</span>

// After:
<span className="relative z-10 flex items-center gap-2">
    Get Started
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
        <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
</span>
```

---

### Task 6: Enhance BentoGrid Content

**File:** [`components/BentoGrid.tsx`](components/BentoGrid.tsx:8-30)

**Change:**

```tsx
// Before:
{
  title: 'Web Development',
  description: 'Custom websites and web applications built with modern technologies like React, Next.js, and TypeScript.',
  col: 'col-span-1 md:col-span-2',
  bg: 'bg-gradient-to-br from-purple-900/20 to-purple-900/5',
  glowColor: 'blue' as const,
  // ... icon
}

// After:
{
  title: 'AI-Powered Web Development',
  description: 'Web applications that learn from user behavior and adapt in real-time. Built with React, Next.js, and intelligent automation.',
  col: 'col-span-1 md:col-span-2',
  bg: 'bg-gradient-to-br from-purple-900/20 to-purple-900/5',
  glowColor: 'blue' as const,
  // ... icon
}
```

**File:** [`components/BentoGrid.tsx`](components/BentoGrid.tsx:31-50)

**Change:**

```tsx
// Before:
{
  title: 'AI Automation',
  description: 'Custom automation solutions that streamline workflows, reduce manual tasks, and improve efficiency.',
  col: 'col-span-1',
  bg: 'bg-gradient-to-br from-purple-900/20 to-purple-900/5',
  glowColor: 'purple' as const,
  // ... icon
}

// After:
{
  title: 'Intelligent Automation',
  description: 'AI-driven systems that eliminate manual work, streamline workflows, and continuously optimize processes for maximum efficiency.',
  col: 'col-span-1',
  bg: 'bg-gradient-to-br from-purple-900/20 to-purple-900/5',
  glowColor: 'purple' as const,
  // ... icon
}
```

**File:** [`components/BentoGrid.tsx`](components/BentoGrid.tsx:51-75)

**Change:**

```tsx
// Before:
{
  title: 'Voice Agents',
  description: 'Natural-sounding voice assistants that can handle calls, appointments, and customer inquiries.',
  col: 'col-span-1',
  bg: 'bg-gradient-to-br from-purple-900/20 to-purple-900/5',
  glowColor: 'green' as const,
  // ... icon
}

// After:
{
  title: 'AI Voice Agents',
  description: 'Advanced voice assistants with natural language understanding. Handle calls, schedule appointments, and resolve inquiries 24/7.',
  col: 'col-span-1',
  bg: 'bg-gradient-to-br from-purple-900/20 to-purple-900/5',
  glowColor: 'green' as const,
  // ... icon
}
```

**File:** [`components/BentoGrid.tsx`](components/BentoGrid.tsx:76-97)

**Change:**

```tsx
// Before:
{
  title: 'AI Chatbots',
  description: 'Intelligent conversational agents that engage your customers 24/7, answer questions, and provide assistance.',
  col: 'col-span-1 md:col-span-2',
  bg: 'bg-gradient-to-br from-purple-900/20 to-purple-900/5',
  glowColor: 'orange' as const,
  // ... icon
}

// After:
{
  title: 'AI Chatbots',
  description: 'Neural network-powered chatbots that understand context, learn from interactions, and provide personalized assistance around the clock.',
  col: 'col-span-1 md:col-span-2',
  bg: 'bg-gradient-to-br from-purple-900/20 to-purple-900/5',
  glowColor: 'orange' as const,
  // ... icon
}
```

**File:** [`components/BentoGrid.tsx`](components/BentoGrid.tsx:113-118)

**Change:**

```tsx
// Before:
<h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
  Our AI Solutions
</h2>
<p className="text-zinc-400 text-lg max-w-2xl mx-auto">
  We deliver cutting-edge AI solutions that help businesses streamline operations, enhance customer experiences, and drive growth.
</p>

// After:
<h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
  AI-Powered Solutions
</h2>
<p className="text-zinc-400 text-lg max-w-2xl mx-auto">
  We build intelligent automation systems that eliminate manual work, streamline operations, and drive unprecedented efficiency.
</p>
```

---

### Task 7: Update Process Section

**File:** [`components/Process.tsx`](components/Process.tsx:6-27)

**Change:**

```tsx
// Before:
const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We analyze your business needs and identify AI opportunities that drive real value.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Our architects create intelligent systems that learn and adapt to your users.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "We build with cutting-edge AI models and ensure seamless integration.",
  },
  {
    number: "04",
    title: "Deployment",
    description:
      "Launch with confidence. We monitor, optimize, and scale your AI solutions.",
  },
];

// After:
const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We analyze your workflows and identify where AI automation can drive maximum efficiency.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We design AI architectures that learn from your data and automate repetitive tasks.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "We build intelligent automation systems with state-of-the-art AI models.",
  },
  {
    number: "04",
    title: "Deployment",
    description:
      "Launch with confidence. We continuously monitor, optimize, and scale your automation solutions.",
  },
];
```

**File:** [`components/Process.tsx`](components/Process.tsx:46-51)

**Change:**

```tsx
// Before:
<h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
  How We Work
</h2>
<p className="text-zinc-400 text-lg max-w-2xl mx-auto">
  A proven methodology for building intelligent digital systems.
</p>

// After:
<h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
  How We Work
</h2>
<p className="text-zinc-400 text-lg max-w-2xl mx-auto">
  A proven methodology for building AI-powered automation systems.
</p>
```

---

### Task 8: Update Footer Company Description

**File:** [`components/Footer.tsx`](components/Footer.tsx:44-47)

**Change:**

```tsx
// Before:
<h4 className="text-white font-bold text-2xl mb-4">NEURAL INC.</h4>
<p className="text-zinc-500 max-w-xs">
  Architecting the next generation of digital intelligence for forward-thinking enterprises.
</p>

// After:
<h4 className="text-white font-bold text-2xl mb-4">NEURAL INC.</h4>
<p className="text-zinc-500 max-w-xs">
  Building AI-powered automation systems that streamline operations and drive efficiency.
</p>
```

---

## Content Flow Verification

After implementing all changes, the content flow will be:

1. **Hero**: "Build Systems that [Modernize Your Web / Automate Busywork / Answer Every Call / Engage Users 24/7]" + "We architect AI-powered automation systems that streamline operations and drive efficiency."

2. **Logo Marquee**: "Built With" - React, Next.js, TypeScript, Tailwind, Motion, OpenAI

3. **BentoGrid**: "AI-Powered Solutions" - AI-Powered Web Development, Intelligent Automation, AI Voice Agents, AI Chatbots

4. **ScrollReveal**: Problem/Solution narrative (8 sentences - unchanged)

5. **Process**: "How We Work" - Discovery, Design, Development, Deployment (all focused on AI automation)

6. **NeuralCTA**: "Ready to Architect the Future?" + "Get Started"

7. **Footer**: "Ready for the shift?" + "LET'S TALK" + "NEURAL INC." - "Building AI-powered automation systems that streamline operations and drive efficiency."

---

## Summary of Changes

| Section          | Changes                                                        |
| ---------------- | -------------------------------------------------------------- |
| **Hero**         | Company name → "NEURAL INC.", Grammar fix, Subheadline updated |
| **Logo Marquee** | Changed to "Built With" with tech stack logos                  |
| **BentoGrid**    | All service descriptions enhanced with AI automation focus     |
| **Process**      | All step descriptions aligned with AI automation               |
| **NeuralCTA**    | CTA standardized to "Get Started"                              |
| **Footer**       | Company description updated to match messaging                 |

---

## Ready for Implementation

All content changes have been documented. Switch to **Code mode** to implement these fixes.
