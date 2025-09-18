# InOurShoes Website - Technical Specification

## 1. Architecture Overview

### Frontend Architecture
- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **State Management**: React Context + useReducer for global state
- **Routing**: React Router v6 with accessibility-focused navigation
- **Styling**: Tailwind CSS with custom design tokens

### Component Architecture
```
components/
├── ui/                  # Basic UI components
│   ├── Button/
│   ├── Input/
│   ├── Modal/
│   └── Badge/
├── layout/              # Layout components
│   ├── Header/
│   ├── Footer/
│   ├── Navigation/
│   └── SkipLinks/
├── features/            # Feature-specific components
│   ├── StoryCard/
│   ├── EventTimeline/
│   ├── TeamMember/
│   └── GameDemo/
└── accessibility/       # Accessibility utilities
    ├── ScreenReaderOnly/
    ├── FocusTrap/
    └── HighContrast/
```

## 2. Data Model

### Content Types

#### Story
```typescript
interface Story {
  id: string;
  title: Record<Language, string>;
  slug: Record<Language, string>;
  excerpt: Record<Language, string>;
  content: Record<Language, string>;
  images: Image[];
  author: string;
  tags: string[];
  publishedAt: Date;
  accessibilityNotes: Record<Language, string>;
  featured: boolean;
}
```

#### Event
```typescript
interface Event {
  id: string;
  title: Record<Language, string>;
  startDate: Date;
  endDate?: Date;
  location: Record<Language, string>;
  description: Record<Language, string>;
  images: Image[];
  resources: Resource[];
  published: boolean;
  category: 'workshop' | 'award' | 'milestone' | 'community';
}
```

#### TeamMember
```typescript
interface TeamMember {
  id: string;
  name: string;
  role: Record<Language, string>;
  bio: Record<Language, string>;
  photo: Image;
  contactLink?: string;
  social?: SocialLinks;
  isLeader: boolean;
}
```

#### SiteMeta
```typescript
interface SiteMeta {
  siteTitle: Record<Language, string>;
  description: Record<Language, string>;
  languages: Language[];
  primaryColor: string;
  logo: Image;
  socialImage: Image;
}
```

## 3. Accessibility Implementation

### Core Principles
1. **Semantic HTML First**: Use proper HTML5 elements
2. **ARIA When Necessary**: Only when semantic HTML isn't sufficient
3. **Keyboard Navigation**: All interactive elements accessible via keyboard
4. **Screen Reader Support**: Proper labeling and descriptions
5. **Visual Accessibility**: High contrast, scalable text, reduced motion

### Key Accessibility Features

#### Keyboard Navigation
- Tab order follows logical reading order
- Focus indicators visible and high contrast
- Skip links to main content and navigation
- Modal focus trapping
- Escape key functionality

#### Screen Reader Support
- Descriptive alt text for images
- ARIA labels for complex interactions
- Live regions for dynamic content updates
- Proper heading hierarchy (h1-h6)

#### Visual Accessibility
- Minimum 4.5:1 contrast ratio for normal text
- Minimum 3:1 contrast ratio for large text
- Text scalable up to 200% without layout breaking
- Reduced motion respect for `prefers-reduced-motion`

## 4. Internationalization (i18n)

### Implementation
- **Library**: react-i18next
- **Fallback Strategy**: English as default
- **Language Detection**: URL param → localStorage → browser language
- **Namespace Organization**: Feature-based namespaces

### File Structure
```
i18n/
├── locales/
│   ├── en/
│   │   ├── common.json
│   │   ├── home.json
│   │   ├── stories.json
│   │   └── navigation.json
│   └── th/
│       ├── common.json
│       ├── home.json
│       ├── stories.json
│       └── navigation.json
└── index.ts
```

### Translation Keys Structure
```json
{
  "navigation": {
    "home": "Home",
    "about": "About",
    "stories": "Stories",
    "team": "Team",
    "events": "Events",
    "demo": "Game Demo",
    "contribute": "Contribute"
  },
  "accessibility": {
    "skipToContent": "Skip to main content",
    "openMenu": "Open navigation menu",
    "closeMenu": "Close navigation menu",
    "switchLanguage": "Switch to {{language}}"
  }
}
```

## 5. Performance Optimization

### Bundle Optimization
- Code splitting by route
- Dynamic imports for heavy components
- Tree shaking for unused dependencies
- Image optimization and lazy loading

### Runtime Performance
- Virtual scrolling for long lists
- Debounced search inputs
- Memoized expensive calculations
- Efficient re-renders with React.memo

### Loading Strategies
- Critical CSS inlined
- Font preloading
- Progressive image loading
- Service worker for caching

## 6. Testing Strategy

### Accessibility Testing
- **Automated**: axe-core integration in Jest tests
- **Manual**: Keyboard navigation testing
- **Screen Reader**: NVDA/VoiceOver testing protocol
- **Visual**: Contrast ratio validation

### Component Testing
- **Unit Tests**: Jest + React Testing Library
- **Integration Tests**: User interaction flows
- **Visual Regression**: Chromatic/Percy for UI consistency

### E2E Testing
- **Cypress**: Critical user journeys
- **Accessibility**: Pa11y integration
- **Performance**: Lighthouse CI

## 7. Content Management

### CMS Integration
- Headless CMS ready (Strapi/Sanity)
- JSON-based content for development
- Image optimization pipeline
- SEO metadata management

### Content Workflow
1. Content creation in CMS
2. Webhook triggers build
3. Static generation with fallback
4. CDN deployment

## 8. SEO & Analytics

### SEO Implementation
- Meta tags and Open Graph
- Structured data (JSON-LD)
- Sitemap generation
- Canonical URLs

### Analytics
- Privacy-first analytics (Plausible)
- Accessibility usage tracking
- Performance monitoring
- User journey analysis

## 9. Deployment & DevOps

### Build Process
- TypeScript compilation
- CSS purging and optimization
- Image optimization
- Bundle analysis

### Deployment Strategy
- **Platform**: Vercel/Netlify
- **Environment**: Staging and Production
- **CI/CD**: GitHub Actions
- **Monitoring**: Error tracking and performance

## 10. Security Considerations

### Content Security
- Input sanitization
- XSS prevention
- CSRF protection
- Secure headers

### Privacy
- GDPR compliance
- Cookie consent
- Data minimization
- Clear privacy policy
