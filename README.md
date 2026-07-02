# Delizioso — Italian Restaurant Website

A responsive restaurant landing page built with **React 18**, **Vite**, and **Tailwind CSS**, based on the provided homepage design.

## Project structure

```
delizioso/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx        # Sticky nav bar with mobile menu
│   │   ├── Hero.jsx          # "Italian Cuisine" hero section
│   │   ├── Welcome.jsx       # "Welcome to delizioso" split section
│   │   ├── MenuCard.jsx      # Single menu item card
│   │   ├── PopularMenu.jsx   # Category filters + menu grid + pagination
│   │   ├── Reservation.jsx   # "Let's reserve a table" section
│   │   ├── Chefs.jsx         # "Our greatest chef" section
│   │   ├── Testimonials.jsx  # Customer review section
│   │   ├── OpenHours.jsx     # Dark banner with opening hours
│   │   └── Footer.jsx        # Site footer
│   ├── data/
│   │   └── siteData.js       # All static content (nav links, menu items, chefs, etc.)
│   ├── App.jsx                # Composes all sections
│   ├── main.jsx                # React root
│   └── index.css               # Tailwind directives + base styles
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── package.json
└── .eslintrc.cjs
```

## Getting started

Requires Node.js 18+.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

The dev server runs at `http://localhost:5173` by default.

## Notes

- **Images**: placeholder food/chef photography is pulled from Unsplash via URLs in `src/data/siteData.js`. Swap these for your own brand assets before shipping.
- **Content**: all copy (nav labels, menu items, prices, chef names, testimonials, contact info) lives in `src/data/siteData.js` — edit that file to update site content without touching components.
- **Styling**: color palette, font families, and border radii are defined as design tokens in `tailwind.config.js` (`primary`, `secondary`, `dark`, `cream`).
- **Responsive**: layouts use Tailwind's `sm:` / `lg:` breakpoints and are tested down to mobile widths (375px).
- **Icons**: from [lucide-react](https://lucide.dev/).
