# InOurShoes Website - Project Setup Guide

## Quick Start

This guide will help you set up the InOurShoes website development environment on your local machine.

### Prerequisites

- **Node.js** (version 18.0.0 or higher)
- **npm** (version 9.0.0 or higher)
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd InOurShoes-Website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   ```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run type-check` - Run TypeScript type checking
- `npm run test` - Run unit tests
- `npm run test:a11y` - Run accessibility tests
- `npm run format` - Format code with Prettier

## Project Structure

```
InOurShoes-Website/
├── public/                     # Static assets
├── src/
│   ├── components/            # React components
│   │   ├── ui/               # Basic UI components
│   │   ├── layout/           # Layout components
│   │   ├── features/         # Feature-specific components
│   │   └── accessibility/    # Accessibility utilities
│   ├── pages/                # Page components
│   ├── hooks/                # Custom React hooks
│   ├── services/             # API services
│   ├── utils/                # Utility functions
│   ├── types/                # TypeScript type definitions
│   ├── i18n/                 # Internationalization
│   │   └── locales/         # Translation files
│   ├── styles/               # Global styles
│   └── assets/               # Images, fonts, icons
├── docs/                      # Documentation
├── tests/                     # Test files
└── config files              # Various configuration files
```

## Development Workflow

### 1. Creating New Components

```bash
# Create a new component directory
mkdir src/components/ui/NewComponent

# Create component files
touch src/components/ui/NewComponent/index.tsx
touch src/components/ui/NewComponent/NewComponent.module.css
touch src/components/ui/NewComponent/NewComponent.test.tsx
```

### 2. Adding New Pages

1. Create page component in `src/pages/`
2. Add route in `src/App.tsx`
3. Add navigation link if needed
4. Add translations for the page

### 3. Adding Translations

1. Add new keys to `src/i18n/locales/en/[namespace].json`
2. Add corresponding Thai translations to `src/i18n/locales/th/[namespace].json`
3. Use `useTranslation` hook in components

### 4. Testing

Run accessibility tests before committing:
```bash
npm run test:a11y
```

Run full test suite:
```bash
npm run test
```

## Code Standards

### TypeScript

- Use strict TypeScript configuration
- Define interfaces for all data structures
- Use type-safe props for components

### Accessibility

- All interactive elements must be keyboard accessible
- Provide proper ARIA labels and descriptions
- Test with screen readers
- Maintain minimum contrast ratios
- Use semantic HTML

### Styling

- Use Tailwind CSS utility classes
- Follow the design system tokens
- Ensure responsive design
- Support dark mode (future)

### Internationalization

- All user-facing text must be translatable
- Use namespace-based organization
- Provide context for translators
- Test both languages

## Environment Variables

Create `.env.local` file for local development:

```env
# API URLs
VITE_API_BASE_URL=http://localhost:8000/api
VITE_CMS_URL=your-cms-url

# Analytics
VITE_ANALYTICS_ID=your-analytics-id

# Feature flags
VITE_ENABLE_DEMO=true
VITE_ENABLE_DONATIONS=false
```

## Deployment

### Production Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Test the production build**
   ```bash
   npm run preview
   ```

3. **Deploy to hosting platform**
   - The `dist/` folder contains the production build
   - Configure hosting for SPA (Single Page Application)
   - Set up proper redirects for client-side routing

### Recommended Hosting Platforms

- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**
- **AWS S3 + CloudFront**

## Performance Optimization

- Images are automatically optimized
- Code splitting is configured
- Service worker for caching
- Lazy loading for routes and components

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Accessibility Testing

### Automated Testing

- axe-core integration in development
- Lighthouse accessibility audits
- Jest accessibility tests

### Manual Testing

- Keyboard navigation
- Screen reader testing (NVDA, VoiceOver)
- High contrast mode
- Zoom testing (up to 200%)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes with proper commit messages
4. Run tests and accessibility checks
5. Submit a pull request

## Getting Help

- **Documentation**: Check the `/docs` folder
- **Issues**: Use GitHub Issues for bug reports
- **Accessibility**: Contact accessibility@inourshoes.org

## License

This project is licensed under the MIT License - see the LICENSE file for details.
