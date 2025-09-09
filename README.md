# Digital Marketing Agency Website

A production-grade bilingual (Arabic/English) website for a digital marketing agency built with React, Vite, and Tailwind CSS.

## Features

- 🌍 **Bilingual Support**: Arabic (RTL) and English (LTR) with i18next
- 🎨 **Modern Design**: 2025 UI trends with premium, crisp aesthetics
- 🌙 **Dark/Light Theme**: Auto-detection with manual toggle
- 📱 **Responsive**: Mobile-first design with Tailwind CSS
- ⚡ **Performance**: Code splitting, lazy loading, and optimized images
- 🎭 **Animations**: Framer Motion with scroll-driven animations
- ♿ **Accessible**: WCAG AA compliant with semantic HTML
- 🔍 **SEO Ready**: Meta tags, JSON-LD, and sitemap support

## Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS v3.4.1
- **Animations**: Framer Motion
- **Internationalization**: i18next + react-i18next
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Icons**: SVG only
- **Fonts**: Tajawal (Arabic), Myriad Pro, Perpetua (English)

## Brand Colors

- **Primary**: #FF873E (Orange)
- **Background**: #FDF8F4 (Light cream)
- **Neutral**: #C4C4C4 (Gray)
- **Ink**: #000000 (Black)

## Project Structure

```
src/
├── app/                 # App configuration and routing
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components (Button, Card, Modal, etc.)
│   ├── layout/         # Layout components (Header, Footer)
│   └── pages/          # Page components (404, etc.)
├── features/           # Feature-based pages
│   ├── home/           # Home page and sections
│   ├── services/       # Services pages
│   ├── case-studies/   # Case studies
│   ├── blog/           # Blog pages
│   ├── about/          # About page
│   ├── events/         # Events page
│   ├── contact/        # Contact page
│   └── careers/        # Careers page
├── assets/             # Static assets
│   ├── images/         # Images
│   ├── icons/          # SVG icons
│   └── fonts/          # Font files
├── styles/             # Global styles
├── i18n/               # Internationalization
├── lib/                # Utilities and stores
└── content/            # Content files (JSON/MDX)
    ├── ar/             # Arabic content
    └── en/             # English content
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd marketing-agency-website
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

## Font Setup

### Arabic Fonts (Tajawal)

- Loaded via Google Fonts CDN
- Fallback: Cairo, sans-serif

### English Fonts (Myriad Pro & Perpetua)

- Self-hosted in `/src/assets/fonts/`
- Add font files to the fonts directory
- Fonts are configured in `src/index.css`

## Internationalization

The website supports Arabic and English with:

- Automatic language detection
- RTL/LTR layout switching
- Localized content in JSON files
- Language toggle in header

### Adding Content

1. Add translations to `src/i18n/ar/translation.json` (Arabic)
2. Add translations to `src/i18n/en/translation.json` (English)
3. Use the `useTranslation` hook in components:

```jsx
import { useTranslation } from 'react-i18next'

const MyComponent = () => {
  const { t } = useTranslation()
  return <h1>{t('nav.home')}</h1>
}
```

## Performance

The website is optimized for performance with:

- Code splitting by route
- Lazy loading of components
- Image optimization with WebP/AVIF support
- Bundle size budget: <180KB gzipped
- Lighthouse scores: ≥90 on all metrics

## Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- WCAG AA color contrast compliance
- Focus management

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Deploy automatically on push

### Netlify

1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`

### Manual Deployment

1. Build the project: `npm run build`
2. Upload the `dist` folder to your web server
3. Configure your server for SPA routing

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please contact the development team or create an issue in the repository.
