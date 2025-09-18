# Figma Design System Guide

## Overview

This document provides guidelines for implementing the InOurShoes design system in Figma, ensuring consistency, accessibility, and developer-friendly handoffs.

## Figma File Structure

### 1. Cover Page
- Project overview and introduction
- Key stakeholders and contacts
- Design principles summary
- Accessibility statement

### 2. Design System Foundation

#### Color Tokens
```
Primary Palette:
- Primary/50: #eff6ff
- Primary/100: #dbeafe
- Primary/200: #bfdbfe
- Primary/300: #93c5fd
- Primary/400: #60a5fa
- Primary/500: #3b82f6
- Primary/600: #2563eb (Main brand)
- Primary/700: #1d4ed8
- Primary/800: #1e40af
- Primary/900: #1e3a8a

Accent Palette:
- Accent/500: #f97316 (Warm orange)
- Accent/600: #ea580c

Semantic Colors:
- Success/500: #10b981
- Warning/500: #f59e0b
- Error/500: #ef4444
- Info/500: #3b82f6
```

#### Typography Scale
```
Heading 1: Inter 36px/1.2 - Bold
Heading 2: Inter 30px/1.2 - SemiBold
Heading 3: Inter 24px/1.25 - SemiBold
Heading 4: Inter 20px/1.25 - Medium
Body Large: Inter 18px/1.6 - Regular
Body Base: Inter 16px/1.5 - Regular
Body Small: Inter 14px/1.5 - Regular
Caption: Inter 12px/1.4 - Regular
```

#### Spacing Tokens
```
Space/1: 4px
Space/2: 8px
Space/3: 12px
Space/4: 16px
Space/6: 24px
Space/8: 32px
Space/12: 48px
Space/16: 64px
Space/20: 80px
Space/24: 96px
```

### 3. Component Library

#### Button Components

**Primary Button**
- Background: Primary/600
- Text: White
- Padding: 12px 24px
- Border Radius: 8px
- Min Height: 44px
- States: Default, Hover, Focus, Disabled

**Secondary Button**
- Background: Transparent
- Text: Primary/600
- Border: 2px Primary/600
- Padding: 10px 22px (adjusted for border)
- Border Radius: 8px
- Min Height: 44px

**Focus States**
- Outline: 2px Primary/600
- Outline Offset: 2px
- Never remove focus indicators

#### Form Components

**Input Field**
- Background: White
- Border: 2px Neutral/300
- Padding: 12px 16px
- Border Radius: 8px
- Min Height: 44px
- Focus: Border Primary/600

**Label**
- Font: Inter 14px Medium
- Color: Neutral/900
- Margin Bottom: 8px

#### Card Components

**Story Card**
- Background: White
- Border: 1px Neutral/200
- Border Radius: 12px
- Padding: 24px
- Shadow: 0 1px 3px rgba(0,0,0,0.1)
- Hover: Transform Y -2px, Shadow 0 10px 25px rgba(0,0,0,0.1)

#### Navigation Components

**Header Navigation**
- Background: White
- Border Bottom: 1px Neutral/200
- Padding: 16px 24px
- Logo + Navigation + Language Toggle + CTA

**Mobile Navigation**
- Hamburger Menu
- Full Screen Overlay
- Focus Trap Implementation

### 4. Page Templates

#### Home Page Layout
```
Hero Section:
- Full width background
- Centered content max-width 1200px
- Heading + Subtitle + 2 CTAs
- Grant badge prominent

About Section:
- 2-column layout (tablet+)
- Statistics cards
- Mission statement

Features Section:
- 4-column grid (desktop)
- 2-column (tablet)
- 1-column (mobile)
- Icon + Title + Description

Call to Action:
- Centered content
- 3 action buttons
- Background accent color
```

#### Story List Page
```
Header:
- Page title
- Filter/Search controls
- Sort options

Content Grid:
- 3 columns (desktop)
- 2 columns (tablet)
- 1 column (mobile)
- Story cards with consistent spacing

Pagination:
- Centered
- Previous/Next + Page numbers
- Accessible keyboard navigation
```

#### Story Detail Page
```
Hero:
- Featured image
- Story title
- Author info
- Reading time
- Share buttons

Content:
- Max-width 800px
- Rich text formatting
- Proper heading hierarchy
- Image galleries

Related Stories:
- 3-card grid
- "More stories" section
```

### 5. Accessibility Specifications

#### Color Contrast
- Normal text: 4.5:1 minimum
- Large text: 3:1 minimum
- UI components: 3:1 minimum
- Include contrast ratio annotations

#### Focus States
- Visible on all interactive elements
- 2px outline minimum
- High contrast colors
- Never rely on color alone

#### Touch Targets
- Minimum 44x44px
- 8px spacing between targets
- Clear hover/active states

#### Typography
- Minimum 16px base size
- Line height 1.5 for body text
- Scalable up to 200% zoom

### 6. Component States

#### Interactive States
Every interactive component must include:
- Default
- Hover
- Focus
- Active
- Disabled
- Loading (where applicable)

#### Form States
- Empty
- Filled
- Error
- Success
- Disabled

### 7. Responsive Breakpoints

```
Mobile: 320px - 640px
Tablet: 641px - 1024px
Desktop: 1025px+
Large Desktop: 1280px+
```

#### Layout Specifications
- Mobile-first approach
- Flexible grid system
- Consistent spacing
- Touch-friendly interactions

### 8. Animation Guidelines

#### Micro-interactions
- Duration: 200-300ms
- Easing: ease-out for entrances, ease-in for exits
- Subtle transform/opacity changes
- Respect prefers-reduced-motion

#### Page Transitions
- Fade in: 300ms
- Slide animations: 250ms
- Loading states: smooth spinners/skeletons

### 9. Iconography

#### Icon Specifications
- Stroke width: 2px
- Size: 16px, 20px, 24px variants
- Style: Heroicons v2 compatible
- Color: Inherit from parent text

#### Accessibility
- Decorative icons: aria-hidden="true"
- Functional icons: proper labels
- Never convey meaning through icons alone

### 10. Content Guidelines

#### Image Specifications
- Aspect ratios: 16:9, 4:3, 1:1
- Alt text examples provided
- Caption styling
- Responsive sizing

#### Writing Tone
- Clear and concise
- Empathetic and inclusive
- Simple language (8th grade reading level)
- Consistent terminology

### 11. Developer Handoff

#### Export Specifications
- SVG icons
- PNG images (2x resolution)
- Design tokens JSON
- CSS variables

#### Documentation
- Component usage examples
- Accessibility notes
- Implementation guidelines
- Code snippets

### 12. Quality Checklist

#### Before Publishing
- [ ] All colors meet contrast requirements
- [ ] Focus states are visible and consistent
- [ ] Touch targets meet minimum size
- [ ] Text is readable at 200% zoom
- [ ] Components have all necessary states
- [ ] Proper heading hierarchy
- [ ] Consistent spacing and alignment
- [ ] Mobile layouts are usable
- [ ] Alt text examples provided
- [ ] Animation respects reduced motion

### 13. Figma Best Practices

#### Organization
- Use proper naming conventions
- Group related elements
- Create reusable components
- Document component variants

#### Collaboration
- Add meaningful descriptions
- Use comments for design decisions
- Link to accessibility resources
- Provide context for developers

#### Maintenance
- Regular design system updates
- Version control for major changes
- Archive outdated components
- Keep documentation current

## Implementation Priority

### Phase 1 (Essential)
1. Color and typography tokens
2. Basic button components
3. Form components
4. Card layouts
5. Header/footer
6. Home page template

### Phase 2 (Extended)
1. Advanced components (modals, dropdowns)
2. All page templates
3. Animation specifications
4. Advanced responsive layouts
5. Dark mode considerations

### Phase 3 (Enhancement)
1. Advanced accessibility features
2. Custom illustrations
3. Interactive prototypes
4. Advanced animation systems
5. A/B testing variants

This design system ensures that the InOurShoes website will be accessible, consistent, and maintainable while providing an excellent user experience for all visitors.
