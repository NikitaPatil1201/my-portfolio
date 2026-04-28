# Portfolio Website

A modern, responsive portfolio website built with React + Vite + TailwindCSS.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open http://localhost:5173 in your browser

## Build & Deploy

### Local Build
```bash
npm run build
npm run preview
```

### Netlify Deployment
1. Push code to GitHub
2. Connect Netlify to your repository
3. Set build command: `npm run build`
4. Set publish directory: `dist`

## Project Structure
- `src/components/` - Reusable React components
- `src/pages/` - Page components
- `src/data/` - Static data (projects, etc.)
- `public/` - Static assets

## Customization
- Update personal info in `src/components/Hero.jsx`
- Add projects in `src/components/Projects.jsx`
- Modify contact details in `src/components/Contact.jsx`
- Customize colors in `tailwind.config.js`
