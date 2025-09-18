# Accessibility Guidelines & Implementation

## Overview

The InOurShoes website is built with accessibility as a core principle, not an afterthought. We aim to exceed WCAG 2.1 AA standards and provide an inclusive experience for all users, including those using assistive technologies.

## Core Accessibility Principles

### 1. Perceivable
Information and UI components must be presentable to users in ways they can perceive.

### 2. Operable
UI components and navigation must be operable by all users.

### 3. Understandable
Information and the operation of UI must be understandable.

### 4. Robust
Content must be robust enough that it can be interpreted reliably by a wide variety of user agents, including assistive technologies.

## Implementation Checklist

### ✅ Keyboard Navigation

#### Requirements
- [ ] All interactive elements are reachable via keyboard
- [ ] Tab order is logical and follows reading order
- [ ] Focus indicators are clearly visible (minimum 2px outline)
- [ ] Skip links provided for main content and navigation
- [ ] No keyboard traps (users can navigate away from any element)

#### Implementation
```jsx
// Skip Links Component
const SkipLinks = () => (
  <div className="skip-links">
    <a href="#main-content" className="skip-link">
      Skip to main content
    </a>
    <a href="#main-navigation" className="skip-link">
      Skip to navigation
    </a>
  </div>
);

// CSS for skip links
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--color-primary-600);
  color: white;
  padding: 8px;
  border-radius: 4px;
  text-decoration: none;
  z-index: 1000;
  transition: top 0.3s;
}

.skip-link:focus {
  top: 6px;
}
```

### ✅ Screen Reader Support

#### Requirements
- [ ] Proper heading hierarchy (h1-h6)
- [ ] Descriptive alt text for all images
- [ ] ARIA labels for complex interactions
- [ ] Live regions for dynamic content updates
- [ ] Form labels properly associated with inputs

#### Implementation
```jsx
// Proper heading hierarchy
<main>
  <h1>InOurShoes Project</h1>
  <section>
    <h2>Our Stories</h2>
    <article>
      <h3>Maria's Journey</h3>
      <h4>Chapter 1: Beginning</h4>
    </article>
  </section>
</main>

// Image with descriptive alt text
<img 
  src="/images/wheelchair-user-workplace.jpg"
  alt="A person using a wheelchair collaborating with colleagues at a modern office desk, demonstrating workplace accessibility"
/>

// Form with proper labeling
<div className="form-group">
  <label htmlFor="story-title" className="form-label">
    Story Title
  </label>
  <input
    type="text"
    id="story-title"
    name="title"
    aria-describedby="title-help"
    className="form-input"
  />
  <div id="title-help" className="form-help">
    Enter a descriptive title for your story
  </div>
</div>

// Live region for dynamic updates
<div aria-live="polite" aria-atomic="true" id="status-updates">
  {statusMessage}
</div>
```

### ✅ Visual Accessibility

#### Color Contrast Requirements
- [ ] Normal text: minimum 4.5:1 contrast ratio
- [ ] Large text (18pt+): minimum 3:1 contrast ratio
- [ ] UI components: minimum 3:1 contrast ratio
- [ ] Focus indicators: minimum 3:1 contrast ratio

#### Implementation
```css
/* High contrast color palette */
:root {
  --text-primary: #111827;      /* 15.8:1 on white */
  --text-secondary: #374151;    /* 7.2:1 on white */
  --text-muted: #6b7280;       /* 4.6:1 on white */
  
  --primary-600: #2563eb;       /* 4.7:1 on white */
  --primary-700: #1d4ed8;       /* 6.3:1 on white */
  
  --focus-ring: #2563eb;        /* High contrast focus */
}

/* Ensure sufficient contrast for all states */
.button-primary {
  background: var(--primary-600);
  color: white; /* 4.7:1 contrast */
}

.button-primary:hover {
  background: var(--primary-700); /* 6.3:1 contrast */
}
```

#### Text Scaling
- [ ] Text scales up to 200% without horizontal scrolling
- [ ] Layout remains functional at increased zoom levels
- [ ] No information loss at high zoom levels

```css
/* Responsive typography that scales well */
.text-responsive {
  font-size: clamp(1rem, 2.5vw, 1.25rem);
  line-height: 1.5;
}

/* Ensure containers adapt to larger text */
.container {
  max-width: 100%;
  overflow-x: auto;
}
```

### ✅ Motor Accessibility

#### Touch Targets
- [ ] Minimum 44x44px touch target size
- [ ] Adequate spacing between clickable elements
- [ ] Large click areas for important actions

```css
/* Minimum touch target sizes */
.btn, .link, [role="button"] {
  min-height: 44px;
  min-width: 44px;
  padding: 12px 16px;
}

/* Adequate spacing between targets */
.btn + .btn {
  margin-left: 8px;
}

/* Large click areas for cards */
.story-card {
  padding: 24px;
}

.story-card-link {
  display: block;
  text-decoration: none;
}
```

#### Reduced Motion
- [ ] Respect `prefers-reduced-motion` setting
- [ ] Provide alternatives to motion-based interactions
- [ ] Allow users to pause, stop, or hide moving content

```css
/* Respect reduced motion preferences */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Provide pause controls for auto-playing content */
.carousel {
  /* Include play/pause buttons */
}

.auto-scrolling {
  /* Include stop/start controls */
}
```

## Component-Specific Guidelines

### Navigation

```jsx
const Navigation = () => (
  <nav role="navigation" aria-label="Main navigation">
    <ul className="nav-list">
      <li>
        <a href="/" aria-current={pathname === '/' ? 'page' : undefined}>
          Home
        </a>
      </li>
      <li>
        <a href="/stories" aria-current={pathname === '/stories' ? 'page' : undefined}>
          Stories
        </a>
      </li>
      {/* More navigation items */}
    </ul>
  </nav>
);
```

### Modal Dialog

```jsx
const Modal = ({ isOpen, onClose, title, children }) => {
  const modalRef = useRef();
  
  useEffect(() => {
    if (isOpen) {
      // Focus first focusable element
      const firstFocusable = modalRef.current.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
      
      // Trap focus within modal
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          onClose();
        }
        // Handle tab key for focus trapping
      };
      
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);
  
  if (!isOpen) return null;
  
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-content" ref={modalRef}>
        <header className="modal-header">
          <h2 id="modal-title">{title}</h2>
          <button 
            onClick={onClose} 
            aria-label="Close dialog"
            className="modal-close"
          >
            ×
          </button>
        </header>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );
};
```

### Form Validation

```jsx
const ContactForm = () => {
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  
  const validateForm = (data) => {
    const newErrors = {};
    
    if (!data.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!data.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    return newErrors;
  };
  
  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="name" className="form-label">
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          aria-describedby={errors.name ? 'name-error' : 'name-help'}
          aria-invalid={errors.name ? 'true' : 'false'}
          className={`form-input ${errors.name ? 'form-input--error' : ''}`}
        />
        {errors.name && (
          <div id="name-error" className="form-error" role="alert">
            {errors.name}
          </div>
        )}
        <div id="name-help" className="form-help">
          Enter your full name
        </div>
      </div>
      
      {/* Success/error messages */}
      {message && (
        <div 
          role="status" 
          aria-live="polite"
          className={`form-message ${message.includes('Error') ? 'form-message--error' : 'form-message--success'}`}
        >
          {message}
        </div>
      )}
      
      <button type="submit" className="btn-primary">
        Send Message
      </button>
    </form>
  );
};
```

## Testing Procedures

### Automated Testing

#### axe-core Integration
```javascript
// Jest test with axe-core
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import HomePage from '../HomePage';

expect.extend(toHaveNoViolations);

test('Home page should be accessible', async () => {
  const { container } = render(<HomePage />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
```

#### Lighthouse CI
```yaml
# .github/workflows/lighthouse.yml
name: Lighthouse CI
on: [push, pull_request]
jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run Lighthouse CI
        run: |
          npm install -g @lhci/cli@0.8.x
          lhci autorun
```

### Manual Testing Checklist

#### Keyboard Navigation
- [ ] Tab through all interactive elements
- [ ] Verify logical tab order
- [ ] Test all keyboard shortcuts
- [ ] Ensure no keyboard traps
- [ ] Verify skip links work

#### Screen Reader Testing
- [ ] Test with NVDA (Windows)
- [ ] Test with VoiceOver (macOS)
- [ ] Test with JAWS (Windows)
- [ ] Verify all content is announced
- [ ] Check heading navigation
- [ ] Test form completion flow

#### Visual Testing
- [ ] Verify at 200% zoom
- [ ] Test in high contrast mode
- [ ] Check focus indicators
- [ ] Verify color contrast ratios
- [ ] Test with different font sizes

### Browser Testing Matrix

| Browser | Version | Screen Reader | Status |
|---------|---------|---------------|---------|
| Chrome  | Latest  | NVDA         | ✅       |
| Firefox | Latest  | NVDA         | ✅       |
| Safari  | Latest  | VoiceOver    | ✅       |
| Edge    | Latest  | NVDA         | ✅       |

## Content Guidelines

### Writing for Accessibility

#### Use Clear Language
- Write in simple, clear sentences
- Use active voice when possible
- Define technical terms
- Use common words instead of jargon

#### Structure Content
- Use descriptive headings
- Break up long paragraphs
- Use lists for related items
- Provide summaries for long content

#### Image Descriptions
```jsx
// Decorative image
<img src="/decorative-pattern.svg" alt="" role="presentation" />

// Informative image
<img 
  src="/chart-disability-employment.png" 
  alt="Bar chart showing 80% employment rate for people without disabilities compared to 35% for people with disabilities in Thailand"
/>

// Complex image with long description
<img 
  src="/accessibility-process-diagram.png"
  alt="Process diagram for accessibility testing"
  longdesc="/accessibility-process-description.html"
/>
```

## Accessibility Statement

### Template
```markdown
# Accessibility Statement for InOurShoes Website

We are committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.

## Conformance Status
The Web Content Accessibility Guidelines (WCAG) defines requirements for designers and developers to improve accessibility for people with disabilities. This website aims to conform to WCAG 2.1 level AA standards.

## Feedback
We welcome your feedback on the accessibility of the InOurShoes website. Please let us know if you encounter accessibility barriers:

- Email: accessibility@inourshoes.org
- Phone: +66 XX XXX XXXX

We try to respond to feedback within 5 business days.

## Compatibility with browsers and assistive technology
This website is designed to be compatible with assistive technologies and the last two versions of major browsers.

## Technical specifications
Accessibility of the InOurShoes website relies on the following technologies:
- HTML
- CSS
- JavaScript
- ARIA

These technologies are relied upon for conformance with the accessibility standards used.

## Assessment approach
We assessed the accessibility of the InOurShoes website by the following approaches:
- Self-evaluation
- External evaluation by accessibility experts
- User testing with people with disabilities

## Date
This statement was created on [Date] using the W3C Accessibility Statement Generator Tool.
```

## Resources

### Tools
- [axe DevTools](https://www.deque.com/axe/devtools/) - Browser extension for accessibility testing
- [WAVE](https://wave.webaim.org/) - Web accessibility evaluation tool
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Accessibility auditing
- [Color Oracle](https://colororacle.org/) - Color blindness simulator

### Guidelines
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM Resources](https://webaim.org/resources/)
- [A11y Project Checklist](https://www.a11yproject.com/checklist/)

### Testing
- [Screen Reader Testing Guide](https://webaim.org/articles/screenreader_testing/)
- [Keyboard Testing Guide](https://webaim.org/articles/keyboard/)
- [Color Contrast Checker](https://webaim.org/resources/contrastchecker/)
