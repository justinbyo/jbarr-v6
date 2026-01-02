# Justin Barr Young Portfolio

Personal portfolio website built with Next.js 16, TypeScript, and CSS Modules.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (fonts, global styles)
│   └── page.tsx            # Home page (composes sections)
├── components/
│   ├── Section/            # Shared section wrapper component
│   └── sections/           # Page section components (Hero, etc.)
└── styles/
    └── globals.css         # Reset, design tokens, utilities
```

## CSS Architecture

- **Global tokens** in `src/styles/globals.css` — CSS custom properties for colors, typography, spacing
- **Co-located CSS Modules** — Each component has its own `.module.css` file alongside it
- **Minimal utilities** — `.container`, `.flow`, `.visually-hidden`, `.full-bleed`, `.text-balance`, `.transition`

## Adding a New Section

1. Create a folder in `src/components/sections/` (e.g., `About/`)
2. Add `About.tsx`, `About.module.css`, and `index.ts`
3. Use the `<Section>` wrapper for consistent padding
4. Import and add to `src/app/page.tsx`

## Development

### Prerequisites

- Node.js 18+
- npm

### Setup

```bash
npm install
```

### Dev Server

```bash
npm run dev
```

Runs at [http://localhost:3000](http://localhost:3000) with hot reload. CSS changes apply instantly on save.

### Build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
