# RealtyPro — Premium Real Estate & Property Marketplace

**Find Your Place. Build Your Future.**
Designed by **PixelCoderStudio** at Megamart.

RealtyPro is a complete, premium, multi-page real estate marketplace template built with
React, Vite, Tailwind CSS, React Router, Framer Motion, Lucide React and Recharts.
It is a **frontend-only** product: there is no database, no backend, no authentication
service and no paid API. All content is predefined JavaScript data, and all user
preferences are stored in `localStorage`.

> **Demo content notice.** Every property, agent, price, development, article and
> testimonial in this template is fictional sample content. Nothing here represents real
> listings, availability, sales or reservations. Inquiry and submission forms show a
> front-end confirmation only — no email is sent and no data is transmitted to a server.

---

## 1. Features

**Pages (18)**

| # | Page | Route |
|---|------|-------|
| 01 | Homepage | `/` |
| 02 | Property listings (32 listings, filters, sort, pagination) | `/properties` |
| 03 | Property details (gallery, floor plan, map, inquiry) | `/property/:slug` |
| 04 | Buy properties | `/buy` |
| 05 | Rent properties | `/rent` |
| 06 | Sell your property (submission form) | `/sell` |
| 07 | Property comparison (up to 4) | `/compare` |
| 08 | Favorites / wishlist | `/favorites` |
| 09 | Agent directory (12 agents) | `/agents` |
| 10 | Agent profile | `/agents/:id` |
| 11 | Locations directory (18 destinations) | `/locations` |
| 12 | Property developments | `/developments` |
| 13 | Mortgage calculator + charts | `/mortgage` |
| 14 | About us | `/about` |
| 15 | Blog / property journal (15 articles) | `/blog` |
| 16 | Blog details | `/blog/:slug` |
| 17 | Contact & FAQ | `/contact` |
| 18 | 404 page + demo user profile | `*` and `/profile` |

**Functionality**

- Property search, keyword search, location/type/price/bedroom/bathroom/size/furnishing/amenity/status filters
- Sorting (featured, newest, price low/high, popularity, area), grid & list views, active filter chips, pagination
- Favorites and comparison lists persisted in `localStorage`
- Full-screen image gallery lightbox with keyboard navigation (← → Esc)
- Recently viewed properties, demo user profile with editable details
- Interactive mortgage calculator with Recharts amortisation charts
- Property inquiry forms and a property submission form with front-end validation
- Agent search and filtering, blog search and category filters, FAQ accordion
- Light and dark themes, toast notifications, scroll reveals, reduced-motion support

---

## 2. Installation

```bash
# 1. Clone or unzip the template
cd realtypro

# 2. Install dependencies (Node 18+ recommended)
npm install

# 3. Start the development server
npm run dev
```

The development server runs at `http://localhost:5173` (or the port Vite assigns).

### Production build

```bash
npm run build      # outputs a production bundle to /dist
npm run preview    # serve the production bundle locally
```

---

## 3. Project structure

```
realtypro/
├── index.html                 # document head, fonts, meta
├── public/                    # static assets copied to /dist
├── src/
│   ├── assets/                # bundled photography + image registry (images.js)
│   ├── components/            # Navbar, Footer, PropertyCard, PropertyFilters,
│   │                          # PropertyGallery, MortgageCalculator, Cards, UI, PageHero, Logo
│   ├── context/               # AppContext — theme, favorites, compare, toasts, profile
│   ├── data/                  # properties, agents, locations, developments,
│   │                          # testimonials, articles, faqs
│   ├── hooks/                 # useLocalStorage
│   ├── pages/                 # one file per page group (see table above)
│   ├── utils/                 # formatting helpers
│   ├── App.tsx                # router + layout shell
│   ├── index.css              # design system (colour, type, components)
│   └── main.tsx               # entry point
└── README.md
```

---

## 4. Editing property data

Open `src/data/properties.js`. Each entry in `rows` is one listing:

```js
{
  id: "RP-1001",
  title: "Casa Lumen — Cliffside Villa",
  type: "Villa",            // Apartment | Villa | House | Penthouse | Commercial | Office | Land | Vacation Home
  purpose: "buy",           // "buy" | "rent"
  city: "Dubai",
  price: 4850000,           // total price for sale, monthly price for rent
  beds: 5, baths: 6, area: 7400,
  furnished: "Furnished",   // Furnished | Semi-Furnished | Unfurnished
  status: "Available",      // Available | New | Reserved
  featured: true,
  popularity: 96,           // used by "most popular" sorting
  listedOn: "2026-01-14",
  yearBuilt: 2023,
  blurb: "Short editorial description shown on cards and detail pages."
}
```

Derived fields (reference number, slug, gallery, amenities, interior/exterior features,
nearby facilities, agent assignment) are attached by `enrich()` at the bottom of the file.
To control those manually, add the same keys to an individual entry — the spread in
`enrich()` lets you override anything.

**Adding an image:** import it in `src/assets/images.js` and reference the import, or use a
remote URL. Every image renders a designed fallback surface if the file fails to load.

## 5. Editing agent data

Open `src/data/agents.js` and edit the `agents` array:

```js
{
  id: "amara-lindqvist",       // used by the /agents/:id route
  name: "Amara Lindqvist",
  role: "Principal Broker",
  company: "RealtyPro International",
  city: "Dubai",
  specialization: "Waterfront & ultra-prime villas",
  languages: ["English", "Swedish", "Arabic"],
  experience: 16, listings: 24, sales: 138, rating: 4.9, since: "2011",
  email: "amara.lindqvist@realtypro.demo",
  phone: "+971 4 555 0101",
  socials: { linkedin: "#", instagram: "#", twitter: "#" },
  bio: "Biography text…"
}
```

Agent portraits are rendered as typographic monogram plates so the template never depends
on portrait photography. Replace `<Monogram>` in `src/components/UI.jsx` with an `<Img>` if
you have licensed portraits.

## 6. Mortgage calculator configuration

`src/components/MortgageCalculator.jsx` contains everything:

- `FREQ` — payment frequencies and the number of payments per year.
- `initialPrice` prop — set from the page that renders the calculator.
- Defaults (`downPct`, `rate`, `years`, `frequency`) live in the component's `useState` calls.
- `useMortgage()` in the same file is a pure hook: it returns the payment, schedule and
  totals, so you can reuse it for inline estimates (see the mortgage card on the property
  detail page).

All figures are estimates. Keep the disclaimer visible if you adapt the copy.

## 7. Theme customisation

Open `src/index.css`:

```css
:root {
  --navy: #142b45;      /* primary ink / dark bands   */
  --charcoal: #202b36;
  --gold: #c5a46d;      /* accent rules, numerals, CTAs */
  --warm-white: #fafaf7;
  --beige: #f1eee7;
  --grey: #89929c;
  --green: #4f806a;     /* status / positive figures  */

  --bg: #fafaf7;        /* page surface   */
  --bg-soft: #f1eee7;   /* alternate bands */
  --panel: #ffffff;
  --ink: #142b45;       /* body text */
  --muted: #6b7683;
  --line: #ddd6c9;      /* hairline rules */
}

html.dark { /* the same variables for the dark "navy stock" theme */ }
```

Typography is set in `index.css` and `index.html`:

- **Playfair Display** — display headings (`.display`, `.display-italic`)
- **Inter** — body, UI and tracked small caps (`.t-caps`, `.t-caps-sm`)

Change the Google Fonts link in `index.html` to swap families; the CSS classes only need
their `font-family` updated.

The logo is a vector `<svg>` in `src/components/Logo.jsx` — edit the paths or swap in your
own mark. Brand name, tagline and footer credit are in `Navbar.jsx`, `Footer.jsx` and
`Logo.jsx`.

## 8. Routing

`src/App.tsx` defines every route inside a `HashRouter`, which makes the production build
work from any host or sub-folder without server rewrites. If you prefer clean URLs and can
add a rewrite rule, replace `HashRouter` with `BrowserRouter`.

## 9. Deployment

### Vercel

1. Push the repository to GitHub/GitLab.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`.
4. Deploy. (Only needed if you switch to `BrowserRouter`: add a rewrite of `/*` → `/index.html`.)

### Netlify

1. Drag the `dist` folder into [app.netlify.com/drop](https://app.netlify.com/drop), or
2. Connect the repository with:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. For `BrowserRouter`, add `/*  /index.html  200` to `public/_redirects`.

### Static hosting

`npm run build` produces a self-contained `dist/` folder. Upload it to any static host
(nginx, Apache, S3 + CloudFront, GitHub Pages). Hash-based URLs require no server config.

## 10. Accessibility notes

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1` per page.
- Visible gold focus rings on every interactive element (`:focus-visible` in `index.css`).
- All images carry alt text; decorative images use empty alt or `aria-hidden`.
- Forms use real `<label>` elements, `aria-pressed` toggles and inline error messaging.
- The gallery lightbox traps keyboard navigation with ← → Esc and announces its purpose.
- Colour contrast targets WCAG AA in both themes.
- Motion honours `prefers-reduced-motion` globally.

## 11. Placeholder licence terms

Replace this section with your own licence before redistribution.

```
Copyright (c) [YEAR] PixelCoderStudio. All rights reserved.

This template is licensed for use in a single end product (free or commercial) by
one client. You may modify the source and publish the resulting project.

You may NOT resell, redistribute, sublicense or otherwise make the template files
available as-is or as part of a competing product, whether modified or unmodified.

Photography supplied with the template is for demonstration purposes only and is
provided under the stock licence of its source. Replace it with your own imagery
before commercial publication.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

## 12. Support

For questions about customisation, structure or deployment, contact PixelCoderStudio
through your Megamart product page.

---

**RealtyPro** — Designed by PixelCoderStudio at Megamart.
"# realtypro" 
