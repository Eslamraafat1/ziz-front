<div align="center">

# ZIZI ABUSALLA — Fashion Store Front End

**A 20-page e-commerce storefront UI for a women's fashion brand — catalog, filters, cart, wishlist, compare, checkout and account area.**
Production client work: the UI behind [ziziabusalla.com](https://ziziabusalla.com/).

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-CC6699?style=flat-square&logo=sass&logoColor=white)
![Swiper](https://img.shields.io/badge/Swiper-11.0.5-6332F6?style=flat-square&logo=swiper&logoColor=white)
![Font Awesome](https://img.shields.io/badge/Font_Awesome-7.0.1-528DD7?style=flat-square&logo=fontawesome&logoColor=white)
[![Live](https://img.shields.io/badge/Live-ziziabusalla.com-2ea44f?style=flat-square&logo=googlechrome&logoColor=white)](https://ziziabusalla.com/)

[**Live Site**](https://ziziabusalla.com/) · [**Portfolio**](https://new-portfolio-ashy-xi.vercel.app) · [**LinkedIn**](https://www.linkedin.com/in/eslamraafat-dev/)

</div>

---

## Screenshots

<p align="center">
  <img src="docs/screenshots/desktop.jpg" alt="ZIZI ABUSALLA live site, desktop 1440x900, Arabic RTL hero slider" width="72%">
  &nbsp;
  <img src="docs/screenshots/mobile.jpg" alt="ZIZI ABUSALLA live site on iPhone 13 with bottom navigation bar" width="22%">
</p>
<p align="center"><sub>Live production site (ziziabusalla.com, Arabic / RTL) — desktop 1440×900 and iPhone 13, captured with Playwright.</sub></p>

<p align="center">
  <img src="docs/screenshots/repo-desktop.jpg" alt="index.html from this repository served locally, English LTR, desktop 1440x900" width="72%">
</p>
<p align="center"><sub>This repository's <code>index.html</code> served locally (English / LTR source), with the store's real catalogue, copy and contact details.</sub></p>

## Overview

| | |
|---|---|
| **Client** | ZIZI ABUSALLA — women's fashion brand (abayas, dresses, sets) |
| **Type** | E-commerce storefront |
| **My role** | Front-end implementation: page templates, responsive Tailwind/Sass UI, product catalog and shopping interactions in vanilla JavaScript |
| **Production** | Live at [ziziabusalla.com](https://ziziabusalla.com/), served by a Laravel back end; Arabic-first (`lang="ar" dir="rtl"`, `og:locale="ar_AR"`) |

> **Repo vs. live:** this repository is the **static front end** (English, LTR) with a JSON catalogue. The live site is a later build of this UI integrated with a Laravel back end (by the back-end developer) and localized to Arabic / RTL for production.
>
> **Content:** product names, categories, prices (EGP), descriptions, product photos, customer reviews, blog articles and contact details come from the live store; Arabic copy was translated to English. The account dashboard, cart totals, shipping options and the free-shipping progress bar are UI demos, not store policies.

## Pages

20 HTML pages:

| Page | Purpose |
|---|---|
| `index.html` | Home — hero slider, "What's new" tabbed products, collections, newsletter offer, best-sellers / new-arrivals banners, benefits, customer reviews, Instagram strip |
| `shop.html` | Product listing with sidebar filters, sorting, grid/list toggle and pagination |
| `categories.html` | Category overview: abayas, red carpet and cocktail dresses, cardigans, tops, T-shirts |
| `product-default.html` | Product detail — image gallery, color & size variants, description/review tabs, prev/next product |
| `search-result.html` | Search results (from the header search) with filtering |
| `cart.html` | Cart with quantities, order note / shipping / coupon popups |
| `checkout.html` | Checkout — customer / shipping details form, discount code and order summary |
| `wishlist.html` | Saved products |
| `compare.html` | Side-by-side product comparison |
| `my-account.html` | Account dashboard — orders, addresses, billing, shipping, settings tabs |
| `login.html` / `register.html` / `forgot-password.html` | Authentication screens |
| `about.html` | Brand story |
| `blog-grid.html` / `blog-detail2.html` | Blog listing (8 articles from the live blog) and article page rendered from `assets/data/Blog.json` (`?id=`) |
| `faqs.html` | FAQ accordion (ordering, sizes & prices, returns, newsletter, contacts) |
| `contact.html` | Contact form and details |
| `coming-soon.html` | Pre-launch page |
| `page-not-found.html` | Custom 404 |

## Key Features

### Shopping UI (vanilla JavaScript)
- **Data-driven catalog:** products are rendered from `assets/data/Product.json` via `fetch`: the 12 pieces published on ziziabusalla.com with categories, sizes, colours, EGP prices (made-to-order pieces show *Price on request*) and live product photos. Prices are formatted by one shared helper (`assets/js/format.js`).
- **Cart, wishlist and compare** with side-drawer modals, persisted in `localStorage` so they survive reloads; header counters stay in sync.
- **Quick-view** and **size-guide** modals, color swatches that swap the product image.
- **Shop filters** (`assets/js/shop.js`): product type, size, colour and price range (EGP 0–13,000), with removable "active filter" chips and "clear all"; **sorting** by best-selling, biggest discount, price high→low / low→high; **grid / list layout** toggle; **pagination**.
- Product detail page (`assets/js/product-detail.js`): synced thumbnail + main Swiper galleries, image popup, description / review tabs, next / previous product navigation.
- Cart countdown timer and a search modal that redirects to the results page.

### Responsive UI
- **Tailwind CSS 3.4.1** utility classes with responsive breakpoints throughout (`sm:`, `md:`, `lg:`, `xl:`, `max-md:` ...).
- **Mobile bottom navigation bar** (Home / Categories / Search / Wishlist / Cart), slide-in mobile menu and touch sliders.
- Compiled CSS contains 67 (Sass) + 21 (Tailwind) `@media` blocks.

### Arabic / RTL (production)
- The production site renders right-to-left with `lang="ar" dir="rtl"` and Arabic copy (see the screenshots above). This repo keeps the English / Arabic language selector as UI only.

### SEO (production site)
Verified from the live HTML of ziziabusalla.com: `rel="canonical"`, Open Graph (`og:type`, `og:site_name`, `og:title`, `og:image`, `og:url`, `og:locale`), `twitter:card="summary_large_image"`, `robots.txt`, and `loading="lazy"` on images.

In this repo:

- Every page has a unique `<title>` and meta description, `<html lang="en" dir="ltr">`, Open Graph / Twitter Card tags and, for public pages, a `rel="canonical"` pointing at the production URL (e.g. `shop.html` → `https://ziziabusalla.com/shop`). Account, cart, checkout, compare and search pages are `noindex`.
- `index.html` carries `ClothingStore` JSON-LD (name, contact details, currency, Instagram / TikTok).
- `sitemap.xml` (production currently has none) and `robots.txt`.
- Product, collection and blog images have descriptive `alt` text, decorative ones `alt=""`; the JS-rendered cards use the product name.

## Tech Stack

| Area | Tools |
|---|---|
| Markup | HTML5 (20 pages) |
| Styling | Tailwind CSS 3.4.1, Sass (SCSS partials), CSS3 |
| Scripting | Vanilla JavaScript (ES6+): `fetch`, `localStorage`, DOM rendering |
| Data | JSON product catalog (`assets/data/Product.json`) |
| Sliders | Swiper 11.0.5 |
| Icons | Phosphor Icons 2.0.3, Font Awesome 7.0.1 (CDN), IcoMoon (TTF) |
| Product page plugins | jQuery 3.7.1 + Magnific Popup 1.1.0 (cdnjs, version-pinned) |

### What is `dist/`?
`dist/` holds the **compiled stylesheets** the pages load: `output-tailwind.css` (Tailwind 3.4.1 build, input `assets/css/style.css`) and `output-scss.css` (compiled from `assets/scss/`). They are committed so the site runs with no build step, and they are the source of truth for styling.

There is no `package.json` / `tailwind.config.js` in the repo because the Tailwind build can't be reproduced exactly from what is here. A rebuild with Tailwind 3.4.1 over this repo's HTML/JS (with the theme colours below) shares 570 selectors with `dist/output-tailwind.css`. The committed file has about 530 more, from template pages that aren't in the repo, and lacks about 30 that the current markup uses. So rebuilding would change the CSS, and it needs a visual check first. Theme colours to carry over if a build is set up: `black #1F1F1F`, `green #D2EF9A`, `red #DB4444`, `yellow #ECB018`, `purple #8684D4`, `surface #F7F7F7`, `line #E9E9E9`, `secondary #696C70`, `secondary2 #A0A0A0`, `outline rgba(0,0,0,.15)`.

## Project Structure

```
ziz-front/
├── index.html, shop.html, categories.html, product-default.html,
│   cart.html, checkout.html, wishlist.html, compare.html,
│   my-account.html, login.html, register.html, forgot-password.html,
│   search-result.html, about.html, blog-grid.html, blog-detail2.html,
│   faqs.html, contact.html, coming-soon.html, page-not-found.html
├── robots.txt, sitemap.xml
├── dist/
│   ├── output-tailwind.css   # compiled Tailwind
│   └── output-scss.css       # compiled Sass
├── assets/
│   ├── scss/       # style.scss + feature partials + layout/
│   ├── css/        # style.css, swiper, icomoon
│   ├── js/         # main.js, shop.js, product-detail.js, blog.js, format.js (EGP prices), swiper
│   ├── data/       # Product.json (live catalogue), Blog.json (live blog articles)
│   └── images/
└── docs/screenshots/
```

## Known Limitations

- Static front end only: login / register / checkout forms, the newsletter and blog comment forms don't submit anywhere, and the account dashboard shows sample orders.
- The language selector doesn't switch to Arabic in this repo (that's the production build's job).
- The Tailwind build can't be rerun yet (see *What is `dist/`?*).

## Run Locally

The catalog is loaded with `fetch`, so serve the folder over HTTP (opening the file directly will block the JSON request):

```bash
git clone https://github.com/Eslamraafat1/ziz-front.git
cd ziz-front

npx serve .
# or
python3 -m http.server 8000   # then open http://localhost:8000
```

<!-- more-projects:start -->
## More of my work

| Project | What it is | Demo |
|---|---|---|
| **[VANTA](https://github.com/Eslamraafat1/E-commerce-New-)** | 3D bilingual e-commerce storefront | [Live](https://e-commerce-new2-delta.vercel.app/en) |
| **[Atlas Estates](https://github.com/Eslamraafat1/New-Real-Estate)** | 3D real estate platform | [Live](https://new-real-estate-jade.vercel.app) |
| **[Crust & Crave](https://github.com/Eslamraafat1/New-Restaurant)** | cinematic restaurant storefront | [Live](https://new-restaurant-kappa.vercel.app) |
| **[NEXORA Academy](https://github.com/Eslamraafat1/Courses-N)** | bilingual e-learning platform | [Live](https://courses-n.vercel.app) |
| **[Nubia](https://github.com/Eslamraafat1/Perfume)** | perfume store on Supabase | [Live](https://perfume-sooty-alpha.vercel.app) |
| **[MONOLITH](https://github.com/Eslamraafat1/3D-Website-)** | 3D architecture studio site | [Live](https://3-d-website-seven-xi.vercel.app) |
| **[Tour Egypt Club](https://github.com/Eslamraafat1/Travel)** | client travel & tours website | [Live](https://touregyptclub.com) |
| **[Portfolio](https://github.com/Eslamraafat1/new-portfolio)** | bilingual Next.js portfolio | [Live](https://new-portfolio-ashy-xi.vercel.app) |

**More client & personal work:** [The Untold Story](https://github.com/Eslamraafat1/Advertising) · [Harvest British College](https://github.com/Eslamraafat1/HarvestNew) · [Namaa](https://github.com/Eslamraafat1/Namaa) · [Physical therapy clinic](https://github.com/Eslamraafat1/Physical-therapy) · [Cord Academy](https://github.com/Eslamraafat1/Cord-academy) · [EVAY cars](https://github.com/Eslamraafat1/Car) · [VISTRA VR mall](https://github.com/Eslamraafat1/VR-Website) · [Prayer times](https://github.com/Eslamraafat1/Prayer-time)

See everything on my [GitHub profile](https://github.com/Eslamraafat1) and [portfolio](https://new-portfolio-ashy-xi.vercel.app/).
<!-- more-projects:end -->

## Author

**Eslam Raafat** — Front-End Developer (React · Next.js · TypeScript)

[Portfolio](https://new-portfolio-ashy-xi.vercel.app) · [LinkedIn](https://www.linkedin.com/in/eslamraafat-dev/) · [GitHub](https://github.com/Eslamraafat1) · [eslamraafat736@gmail.com](mailto:eslamraafat736@gmail.com)

---

<sub>© ZIZI ABUSALLA. Brand name, content and imagery belong to the client; the code is shared here for portfolio purposes only.</sub>
