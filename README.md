# BS Yadav & Sons Shuttering Store

A modern, production-grade marketing website for **M/S BS Yadav & Sons Shuttering Store**, a construction formwork hire business based in Begowal, Punjab, India.

## What It Is

The site presents the store's full service offering — shuttering plates, adjustable props (bali), U-heads, tripod stands, and tool kits — along with contact details, trust signals, and a clear call to action for contractors looking to hire formwork for slab casting.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [TanStack Start](https://tanstack.com/start) |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS variables |
| Fonts | Barlow Condensed (Google Fonts) |
| Deployment | Netlify |
| Language | TypeScript 5.7 (strict mode) |

## Running Locally

### Prerequisites

- Node.js v18+
- npm (or pnpm)

### Steps

```bash
# Install dependencies
npm install

# Start dev server (with Netlify feature emulation)
npx netlify dev
# → http://localhost:8888

# Or start the raw Vite dev server
npm run dev
# → http://localhost:3000
```

### Build for Production

```bash
npm run build
# Output in dist/client
```

## Project Structure

```
src/
  routes/
    __root.tsx     # Root layout, head metadata
    index.tsx      # Main landing page (the entire site)
  styles.css       # Global styles, CSS variables, animations
public/            # Static assets
netlify.toml       # Netlify build config
```

## Design

Industrial/construction aesthetic with:
- Deep charcoal and warm amber color palette
- Barlow Condensed display typeface
- Hatching texture overlays and noise effects
- Clip-path CTA buttons
- Animated hero with stat cards
- Responsive two-column layouts
