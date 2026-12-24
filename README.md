# FASHION STORE — Modern Apparel & Accessories

A responsive editorial fashion e-commerce storefront built with **semantic HTML5, modular CSS3, and native ES Modules** — zero build step required, offline-friendly SVG garment illustrations with live color swatch previews, persistent cart/wishlist/orders, and automated Node.js checks and unit tests.

## Features

- **Editorial Storefront Layout**: Announcement bar, sticky header with mobile nav drawer, available fashion options grid, Shopping Time hero banner, trust strip, and footer.
- **Upcoming Festival Sales Table**: Discount highlights with strikethrough markdowns, date ranges, and click-to-copy promo codes.
- **Interactive Product Catalog**: 12 curated products across apparel and accessories with category pills, live debounced search, price/size/sale/new filters, sorting, active filter chips, and pagination.
- **Color Swatches & Quick View**: Dynamic SVG garment artwork that previews selected colorways, plus a quick-view modal with size selection, reviews, and an interactive cm/in size guide.
- **Shopping Bag, Wishlist & Checkout**: Variant-aware cart with quantity steppers, promo codes (`WELCOME15`, etc.), free-shipping progress meter, wishlist drawer with move-to-bag, multi-step demo checkout (Card, UPI, COD), and recent orders history.
- **Seasonal Lookbook, FAQ & Newsletter**: One-click shop-the-look bundles, accessible FAQ accordion, and inline-validated newsletter signup.
- **Theme & Accessibility**: Light/dark mode toggle honoring system preference, keyboard shortcuts, visible focus rings, skip link, and reduced-motion support.

## Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `/` | Focus catalog search |
| `C` | Open shopping bag |
| `W` | Open wishlist |
| `Esc` | Close active drawer or modal |

## Project Structure

```text
fashion-store/
├── index.html
├── package.json
├── css/
│   ├── tokens.css        # Design tokens & light/dark theme variables
│   ├── base.css          # Reset, typography & shared utilities
│   ├── header.css        # Announcement bar, sticky header & mobile nav
│   ├── hero.css          # Options grid, hero banner & sales table
│   ├── catalog.css       # Filters, product cards, lookbook & benefits
│   ├── overlays.css      # Drawers, modals, quick-view & checkout
│   ├── footer.css        # FAQ, newsletter, footer & toasts
│   └── a11y.css          # Focus rings & reduced-motion rules
├── js/
│   ├── app.js            # Storefront bootstrap & event wiring
│   ├── core/             # State, cart, promo, wishlist, filters, sort & orders
│   ├── data/             # Config, categories, catalog, sales, promos & editorial
│   ├── ui/               # Modular DOM renderers & interactive dialogs
│   └── utils/            # Formatting, storage, DOM & validation helpers
├── scripts/
│   └── check-syntax.js   # Syntax, import & stylesheet checker
└── tests/
    └── run-all.js        # Unit test suite for core store logic
```

## Getting Started

Open `index.html` using any local static server (required for native ES modules):

```bash
# Using Python
python -m http.server 8000

# Or using Node
npx serve .
```

Then visit `http://localhost:8000`.

## Scripts

Requires Node.js >= 16.

```bash
npm run check   # Verify CSS links, JS syntax, and ES module imports
npm test        # Run core unit tests (cart, promos, wishlist, catalog, validators)
```

## License

MIT — see [LICENSE](LICENSE).
