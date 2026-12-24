# SUNMARG INDIA (`sunmargindia.com`) — React + Vite + Tailwind Architecture

Official website project foundation for **SUNMARG INDIA (`sunmargindia.com`)**, built with **React 18**, **Vite**, **Tailwind CSS v4**, **React Router DOM**, **Lucide React**, **Framer Motion**, **React Helmet Async**, and **ESLint**.

> **Phase Note:** This repository currently contains the project foundation, routing skeleton, centralized data registries, design token structure, and advanced SEO architecture. No UI design, dummy content, or keyword research has been added yet.

---

## 1. Tech Stack

- **Framework:** React.js (JavaScript ES6+) + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + centralized CSS variables
- **Routing:** `react-router-dom`
- **Icons:** `lucide-react`
- **Animations:** `framer-motion`
- **SEO Metadata:** `react-helmet-async`
- **Code Quality:** ESLint 9 (`eslint.config.js`)

---

## 2. Complete Folder Structure

```text
SUNMARINDIA 2/
├── .env.example                         # Public env template (VITE_GA4_MEASUREMENT_ID, etc.)
├── .gitignore                           # Git ignore rules
├── eslint.config.js                     # ESLint configuration
├── index.html                           # Vite HTML entry point
├── package.json                         # Dependencies & npm scripts (dev, build, lint, preview)
├── vite.config.js                       # Vite + React + Tailwind v4 + @ alias configuration
├── README.md                            # Developer & architecture guide
├── docs/                                # Project notes & guidelines
├── public/                              # Static files served as-is (robots.txt, sitemap.xml, fonts, images)
│   ├── fonts/
│   └── images/
└── src/
    ├── App.jsx                          # Root app wrapping HelmetProvider & BrowserRouter
    ├── main.jsx                         # React DOM entry point & global CSS import
    ├── assets/
    │   ├── icons/                       # Custom SVG icons
    │   └── images/
    │       ├── blog/                    # Blog featured & inline images
    │       ├── brand/                   # Official brand logo & OG images
    │       ├── certifications/          # Certification badges & images
    │       ├── portfolio/
    │       │   ├── previews/            # Desktop & mobile device previews
    │       │   ├── screenshots/         # Full-size project screenshots
    │       │   └── thumbnails/          # Portfolio card thumbnails
    │       └── services/                # Images for all 9 services
    ├── components/
    │   ├── blog/                        # Blog-specific components
    │   ├── certification/               # Certification-specific components
    │   ├── common/                      # Reusable UI primitives (buttons, cards, etc.)
    │   ├── contact/                     # Contact form & map/inquiry components
    │   ├── home/                        # Home page section components
    │   ├── layout/                      # Header, Navbar, Footer, Breadcrumbs
    │   ├── portfolio/                   # Portfolio grid, filters & device preview components
    │   ├── seo/
    │   │   └── SeoHead.jsx              # Dedicated SEO head & JSON-LD injector
    │   └── services/                    # Service cards, comparison & detail components
    ├── config/
    │   ├── env.js                       # Safe reader for VITE_* public env variables
    │   └── site.config.js               # Central site URL, name & verified contact config
    ├── data/
    │   ├── blog/
    │   │   └── blogData.js              # Centralized blog posts, authors, categories & related slugs
    │   ├── certifications/
    │   │   └── certificationsData.js    # Certification details & verification links (separate from services)
    │   ├── portfolio/
    │   │   └── portfolioData.js         # Portfolio projects, tech stack, URLs & SEO metadata
    │   └── services/
    │       └── servicesData.js          # Centralized registry for all 9 company services
    ├── hooks/                           # Custom React hooks
    ├── layouts/
    │   └── MainLayout.jsx               # Main page layout wrapper (<Outlet />)
    ├── pages/
    │   ├── about/AboutPage.jsx          # About Us page
    │   ├── blog/BlogPage.jsx            # Blog listing page
    │   ├── blog/BlogDetailPage.jsx      # Individual blog article page
    │   ├── certification/CertificationPage.jsx # Certification page
    │   ├── contact/ContactPage.jsx      # Contact Us page
    │   ├── home/HomePage.jsx            # Home page
    │   ├── not-found/NotFoundPage.jsx   # 404 Not Found page
    │   ├── portfolio/PortfolioPage.jsx  # Portfolio listing page
    │   ├── portfolio/PortfolioDetailPage.jsx # Individual project detail page
    │   ├── services/ServicesPage.jsx    # Services overview page
    │   └── services/ServiceDetailPage.jsx # Individual service detail page
    ├── routes/
    │   ├── AppRoutes.jsx                # React Router DOM route definitions
    │   └── routePaths.js                # Centralized route path constants
    ├── seo/
    │   ├── keywords/
    │   │   └── serviceKeywords.js       # Keyword buckets for all 9 services
    │   ├── local/
    │   │   └── localSeoConfig.js        # Mumbai & South Mumbai local SEO config
    │   ├── performance/
    │   │   └── vitalsConfig.js          # Core Web Vitals & performance config
    │   ├── schemas/
    │   │   └── schemaBuilders.js        # JSON-LD builders (Organization, LocalBusiness, Service, etc.)
    │   ├── technical/
    │   │   └── technicalSeoConfig.js    # Redirects & XML sitemap route registry
    │   ├── pageMeta.js                  # Page-wise titles, descriptions & OG settings
    │   └── seoConfig.js                 # Canonical URL builder & SEO integration IDs
    ├── styles/
    │   ├── global.css                   # Tailwind CSS v4 import, @theme & base classes
    │   └── variables.css                # Brand color, typography & spacing CSS variables
    └── utils/                           # Reusable helper functions
```

---

## 3. Where to Edit Key Parts of the Website

| Area | Where to Edit |
| :--- | :--- |
| **Pages** | `src/pages/<page-name>/` |
| **Routing & URLs** | `src/routes/routePaths.js` and `src/routes/AppRoutes.jsx` |
| **Components** | `src/components/<section>/` (`common/`, `layout/`, `home/`, `services/`, `portfolio/`, `blog/`, `contact/`, `certification/`, `seo/`) |
| **Services (All 9)** | `src/data/services/servicesData.js` |
| **Portfolio Projects** | `src/data/portfolio/portfolioData.js` + images in `src/assets/images/portfolio/` |
| **Certifications** | `src/data/certifications/certificationsData.js` + images in `src/assets/images/certifications/` |
| **Blog Articles** | `src/data/blog/blogData.js` + images in `src/assets/images/blog/` |
| **Images & Logos** | `src/assets/images/` (`brand/`, `services/`, `portfolio/`, `certifications/`, `blog/`) and `public/images/` |
| **Brand Colors & Fonts** | `src/styles/variables.css` and `src/styles/global.css` *(do not finalize brand colors until the official logo is received)* |
| **Page SEO & Keywords** | `src/seo/pageMeta.js` and `src/seo/keywords/serviceKeywords.js` |
| **Structured Data (Schema)** | `src/seo/schemas/schemaBuilders.js` |
| **Local SEO (Mumbai / South Mumbai)** | `src/seo/local/localSeoConfig.js` |
| **Technical SEO (Sitemaps / Redirects)** | `src/seo/technical/technicalSeoConfig.js` + `public/robots.txt` & `public/sitemap.xml` |
| **Analytics & Verification IDs** | Copy `.env.example` to `.env.local` and set `VITE_GA4_MEASUREMENT_ID`, `VITE_GTM_CONTAINER_ID`, `VITE_GSC_VERIFICATION_TOKEN`, and `VITE_GBP_PROFILE_ID`. Read safely via `src/config/env.js`. |

---

## 4. Available Scripts

```bash
npm run dev       # Start local Vite development server
npm run build     # Build production bundle into dist/
npm run lint      # Run ESLint across the project
npm run preview   # Preview the production build locally
```
