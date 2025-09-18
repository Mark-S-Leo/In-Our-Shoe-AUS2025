# InOurShoes Website - Accessibility-First Portfolio

A modern, accessible, and bilingual (English/Thai) portfolio website for the InOurShoes project - raising awareness for PWDs (People with Disabilities) in Thailand.

## 🏆 Winner - AUS 2025 Summer Program (Group W)

## Project Overview

InOurShoes is an awareness project focused on highlighting the experiences and challenges of people with disabilities in Thailand. This website serves as the primary public-facing hub for the project, featuring stories, team information, game demos, and community engagement tools.

## Key Features

- ♿ **Accessibility-First Design** (WCAG 2.1 AA compliant)
- 🌐 **Bilingual Support** (English/Thai with easy toggling)
- 📱 **Mobile-First Responsive Design**
- 🎮 **Interactive Game Demo**
- 📖 **Story Collection & Management**
- 📅 **Events & Achievements Timeline**
- 👥 **Team Showcase**
- 🎨 **Modern UI/UX with Component-Based Architecture**

## Tech Stack

- **Frontend**: React.js with TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Internationalization**: react-i18next
- **CMS**: Headless CMS ready (Strapi/Sanity compatible)
- **Accessibility**: axe-core integration
- **Build Tool**: Vite
- **Deployment**: Vercel/Netlify ready

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run accessibility tests
npm run test:a11y
```

## Project Structure

```
src/
├── components/           # Reusable UI components
├── pages/               # Page components
├── services/            # API and data services
├── i18n/               # Internationalization files
├── styles/             # Global styles and tokens
├── assets/             # Images, icons, fonts
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
└── types/              # TypeScript type definitions
```

## Design System

Our design system prioritizes accessibility and consistency:

- **Color Palette**: High contrast ratios (4.5:1 minimum)
- **Typography**: Inter font family with clear hierarchy
- **Spacing**: 8px baseline grid system
- **Components**: Fully accessible and keyboard navigable

## Accessibility Features

- ✅ Keyboard-only navigation support
- ✅ Screen reader compatibility
- ✅ High contrast color schemes
- ✅ Scalable text (up to 200% zoom)
- ✅ Alternative text for all images
- ✅ Video captions and transcripts
- ✅ Form error handling with ARIA
- ✅ Skip links and landmarks
- ✅ Reduced motion support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Run accessibility tests
4. Submit a pull request

## Content Management

The website supports easy content updates through:
- JSON-based content files
- Headless CMS integration
- Multilingual content management
- Media asset optimization

## Contact

For questions about the project or website, please contact the InOurShoes team.

## License

This project is part of the AUS 2025 Summer Program under NUSC grant funding.
