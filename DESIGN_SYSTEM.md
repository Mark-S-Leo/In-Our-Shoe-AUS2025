# Design System Documentation

## Overview

The InOurShoes design system prioritizes accessibility, clarity, and cultural sensitivity. Every design decision is validated against WCAG 2.1 AA standards and tested with screen readers and keyboard navigation.

## Color System

### Primary Palette

```css
:root {
  /* Primary Brand Colors */
  --color-primary-50: #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-200: #bfdbfe;
  --color-primary-300: #93c5fd;
  --color-primary-400: #60a5fa;
  --color-primary-500: #3b82f6;
  --color-primary-600: #2563eb;  /* Main brand color */
  --color-primary-700: #1d4ed8;
  --color-primary-800: #1e40af;
  --color-primary-900: #1e3a8a;
  
  /* Accent Colors */
  --color-accent-50: #fff7ed;
  --color-accent-100: #ffedd5;
  --color-accent-200: #fed7aa;
  --color-accent-300: #fdba74;
  --color-accent-400: #fb923c;
  --color-accent-500: #f97316;  /* Warm orange accent */
  --color-accent-600: #ea580c;
  --color-accent-700: #c2410c;
  --color-accent-800: #9a3412;
  --color-accent-900: #7c2d12;
}
```

### Neutral Palette

```css
:root {
  /* Neutral Grays */
  --color-neutral-50: #fafafa;
  --color-neutral-100: #f4f4f5;
  --color-neutral-200: #e4e4e7;
  --color-neutral-300: #d4d4d8;
  --color-neutral-400: #a1a1aa;
  --color-neutral-500: #71717a;
  --color-neutral-600: #52525b;
  --color-neutral-700: #3f3f46;
  --color-neutral-800: #27272a;
  --color-neutral-900: #18181b;
}
```

### Semantic Colors

```css
:root {
  /* Semantic Colors */
  --color-success-500: #10b981;
  --color-success-600: #059669;
  --color-warning-500: #f59e0b;
  --color-warning-600: #d97706;
  --color-error-500: #ef4444;
  --color-error-600: #dc2626;
  --color-info-500: #3b82f6;
  --color-info-600: #2563eb;
}
```

### Accessibility Colors

```css
:root {
  /* High Contrast Mode */
  --color-text-primary: #111827;        /* 4.5:1 on white */
  --color-text-secondary: #374151;      /* 4.5:1 on white */
  --color-text-muted: #6b7280;         /* 4.5:1 on white */
  --color-text-inverse: #ffffff;        /* 4.5:1 on primary */
  
  /* Focus States */
  --color-focus-ring: #2563eb;
  --color-focus-ring-offset: #ffffff;
}
```

## Typography

### Font Stack

```css
:root {
  /* Primary Font Family */
  --font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  
  /* Display Font (for headlines) */
  --font-display: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  
  /* Monospace (for code) */
  --font-mono: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
}
```

### Type Scale

```css
:root {
  /* Font Sizes */
  --text-xs: 0.75rem;     /* 12px */
  --text-sm: 0.875rem;    /* 14px */
  --text-base: 1rem;      /* 16px - base size */
  --text-lg: 1.125rem;    /* 18px */
  --text-xl: 1.25rem;     /* 20px */
  --text-2xl: 1.5rem;     /* 24px */
  --text-3xl: 1.875rem;   /* 30px */
  --text-4xl: 2.25rem;    /* 36px */
  --text-5xl: 3rem;       /* 48px */
  --text-6xl: 3.75rem;    /* 60px */
  
  /* Line Heights */
  --leading-tight: 1.25;
  --leading-snug: 1.375;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;
  --leading-loose: 2;
  
  /* Font Weights */
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
}
```

### Typography Components

#### Headings
```css
.heading-1 {
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
  color: var(--color-text-primary);
}

.heading-2 {
  font-size: var(--text-3xl);
  font-weight: var(--font-semibold);
  line-height: var(--leading-tight);
  color: var(--color-text-primary);
}

.heading-3 {
  font-size: var(--text-2xl);
  font-weight: var(--font-semibold);
  line-height: var(--leading-snug);
  color: var(--color-text-primary);
}

.heading-4 {
  font-size: var(--text-xl);
  font-weight: var(--font-medium);
  line-height: var(--leading-snug);
  color: var(--color-text-primary);
}
```

#### Body Text
```css
.body-large {
  font-size: var(--text-lg);
  font-weight: var(--font-normal);
  line-height: var(--leading-relaxed);
  color: var(--color-text-primary);
}

.body-base {
  font-size: var(--text-base);
  font-weight: var(--font-normal);
  line-height: var(--leading-normal);
  color: var(--color-text-primary);
}

.body-small {
  font-size: var(--text-sm);
  font-weight: var(--font-normal);
  line-height: var(--leading-normal);
  color: var(--color-text-secondary);
}
```

## Spacing System

### Spacing Scale (8px baseline grid)

```css
:root {
  --space-1: 0.25rem;    /* 4px */
  --space-2: 0.5rem;     /* 8px */
  --space-3: 0.75rem;    /* 12px */
  --space-4: 1rem;       /* 16px */
  --space-5: 1.25rem;    /* 20px */
  --space-6: 1.5rem;     /* 24px */
  --space-8: 2rem;       /* 32px */
  --space-10: 2.5rem;    /* 40px */
  --space-12: 3rem;      /* 48px */
  --space-16: 4rem;      /* 64px */
  --space-20: 5rem;      /* 80px */
  --space-24: 6rem;      /* 96px */
  --space-32: 8rem;      /* 128px */
}
```

### Layout Spacing

```css
:root {
  /* Container Widths */
  --container-sm: 640px;
  --container-md: 768px;
  --container-lg: 1024px;
  --container-xl: 1280px;
  --container-2xl: 1536px;
  
  /* Section Spacing */
  --section-padding-mobile: var(--space-12);
  --section-padding-tablet: var(--space-16);
  --section-padding-desktop: var(--space-24);
  
  /* Component Spacing */
  --component-padding-sm: var(--space-4);
  --component-padding-md: var(--space-6);
  --component-padding-lg: var(--space-8);
}
```

## Component Specifications

### Button Components

#### Primary Button
```css
.btn-primary {
  padding: var(--space-3) var(--space-6);
  background-color: var(--color-primary-600);
  color: var(--color-text-inverse);
  border: 2px solid var(--color-primary-600);
  border-radius: 0.5rem;
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  transition: all 0.2s ease-in-out;
}

.btn-primary:hover {
  background-color: var(--color-primary-700);
  border-color: var(--color-primary-700);
}

.btn-primary:focus {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

#### Secondary Button
```css
.btn-secondary {
  padding: var(--space-3) var(--space-6);
  background-color: transparent;
  color: var(--color-primary-600);
  border: 2px solid var(--color-primary-600);
  border-radius: 0.5rem;
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  transition: all 0.2s ease-in-out;
}

.btn-secondary:hover {
  background-color: var(--color-primary-50);
}

.btn-secondary:focus {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
```

### Card Components

#### Story Card
```css
.story-card {
  background: var(--color-neutral-50);
  border: 1px solid var(--color-neutral-200);
  border-radius: 0.75rem;
  padding: var(--space-6);
  transition: all 0.2s ease-in-out;
}

.story-card:hover {
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.story-card:focus-within {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
```

### Form Components

#### Input Field
```css
.input-field {
  width: 100%;
  padding: var(--space-3) var(--space-4);
  border: 2px solid var(--color-neutral-300);
  border-radius: 0.5rem;
  font-size: var(--text-base);
  color: var(--color-text-primary);
  background-color: var(--color-neutral-50);
  transition: border-color 0.2s ease-in-out;
}

.input-field:focus {
  outline: none;
  border-color: var(--color-primary-600);
  box-shadow: 0 0 0 1px var(--color-primary-600);
}

.input-field:invalid {
  border-color: var(--color-error-500);
}

.input-field:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background-color: var(--color-neutral-100);
}
```

## Breakpoints

```css
:root {
  /* Responsive Breakpoints */
  --breakpoint-sm: 640px;   /* Mobile */
  --breakpoint-md: 768px;   /* Tablet */
  --breakpoint-lg: 1024px;  /* Desktop */
  --breakpoint-xl: 1280px;  /* Large Desktop */
  --breakpoint-2xl: 1536px; /* Extra Large */
}
```

## Animation & Motion

### Transitions
```css
:root {
  /* Transition Durations */
  --duration-fast: 0.15s;
  --duration-normal: 0.2s;
  --duration-slow: 0.3s;
  
  /* Easing Functions */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Accessibility Utilities

### Screen Reader Only
```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

### Focus Management
```css
.focus-ring {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.focus-ring-inset {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: -2px;
}
```

### High Contrast Support
```css
@media (prefers-contrast: high) {
  :root {
    --color-text-primary: #000000;
    --color-text-secondary: #000000;
    --color-primary-600: #0000ff;
    --color-error-500: #ff0000;
    --color-success-500: #008000;
  }
}
```

## Usage Guidelines

### Do's
- Always use semantic color tokens instead of raw hex values
- Test all color combinations for WCAG AA compliance
- Use consistent spacing from the 8px grid system
- Implement proper focus states for all interactive elements
- Test with screen readers and keyboard navigation

### Don'ts
- Don't use color alone to convey information
- Don't create custom spacing values outside the system
- Don't rely solely on automated accessibility testing
- Don't use animations without reduced motion support
- Don't override focus styles without providing alternatives

## Implementation Notes

### CSS Custom Properties
All design tokens are implemented as CSS custom properties for easy theming and maintenance.

### Tailwind Integration
Design tokens can be easily integrated into Tailwind CSS configuration for utility-first development.

### Component Library
Each component should be built with accessibility in mind and include proper ARIA attributes where necessary.
