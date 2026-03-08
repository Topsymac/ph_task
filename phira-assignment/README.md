# Shopify Landing Page Sections – Metafield Reference

## Sections Overview

| File | Section Name |
|---|---|
| `sections/hero.liquid` | Hero / Intro |
| `sections/how-it-works.liquid` | How It Works |
| `sections/why-love-us.liquid` | Why You'll Love Us |
| `sections/faqs.liquid` | FAQs |

---

## How to Add Sections to a Shopify Store

1. Copy all five `.liquid` files into your theme's `sections/` folder
2. In Shopify Admin go to **Online Store → Pages → Add page**
3. Give the page a title e.g. `Landing Page`
4. In the right sidebar under **Theme template** select `page` (or a custom `page.landing` template)
5. Save the page
6. Go to **Online Store → Customize**, navigate to the page, and add each section from the sidebar

---

## Metafield Setup

All metafields are attached to the **`page`** resource.

Create metafield definitions in:
**Shopify Admin → Settings → Custom data → Pages**

Then populate values on your page in:
**Shopify Admin → Online Store → Pages → [your page] → scroll to bottom**

---

## Metafield Namespace & Keys

### `hero` namespace

| Key | Type | Description |
|---|---|---|
| `hero.heading` | Single line text | Main headline |
| `hero.subheading` | Single line text | Subtitle below headline |
| `hero.cta_label` | Single line text | CTA button text |
| `hero.cta_url` | URL | CTA button link |
| `hero.trust_line` | Single line text | Trust badge text below CTA |
| `hero.image` | File (image) | Hero image — right column on desktop |

### `how_it_works` namespace

| Key | Type | Description |
|---|---|---|
| `how_it_works.title` | Single line text | Section heading |
| `how_it_works.cta_label` | Single line text | CTA button text |
| `how_it_works.cta_url` | URL | CTA button link |
| `how_it_works.steps` | JSON | Array of step objects — see shape below |

**`steps` JSON shape:**
```json
[
  {
    "icon": "https://cdn.shopify.com/s/files/your-icon.svg",
    "title": "Choose your delivery day",
    "description": "Wed / Fri"
  },
  {
    "icon": "https://cdn.shopify.com/s/files/your-icon.svg",
    "title": "We cook & deliver",
    "description": "One set menu. Four dishes. Two servings."
  }
]
```

> **Note:** JSON metafields must be defined as type `JSON` in Shopify Admin.
> They are accessed in Liquid using `.value`:
> `assign steps = page.metafields['how_it_works']['steps'].value`

### `why_love_us` namespace

| Key | Type | Description |
|---|---|---|
| `why_love_us.title` | Single line text | Section heading |
| `why_love_us.cta_label` | Single line text | CTA button text |
| `why_love_us.cta_url` | URL | CTA button link |
| `why_love_us.image` | File (image) | Side image — right column on desktop |
| `why_love_us.benefits` | JSON | Array of benefit objects — see shape below |

**`benefits` JSON shape:**
```json
[
  {
    "icon": "https://cdn.shopify.com/s/files/your-icon.svg",
    "title": "Flavour-first",
    "description": "All curries made in house in small batches – zero shortcuts."
  }
]
```

> **Note:** Accessed in Liquid as:
> `assign benefits = page.metafields['why_love_us']['benefits'].value`

### `faqs` namespace

| Key | Type | Description |
|---|---|---|
| `faqs.title` | Single line text | Section heading |
| `faqs.items` | JSON | Array of FAQ objects — see shape below |

**`items` JSON shape:**
```json
[
  {
    "question": "What is it?",
    "answer": "A weekly delivery of fresh, Indian-inspired dinners.",
    "defaultOpen": true
  }
]
```

> **Note:** Accessed in Liquid as:
> `assign faqs = page.metafields['faqs']['items'].value`

---

## How Metafields Are Read in Liquid

Each section reads values from the page object like this:
```liquid
{%- liquid
  assign ns      = 'hero'
  assign heading = page.metafields[ns]['heading'] | default: 'Fallback text'
-%}
```

All sections include hardcoded fallback values so pages render correctly
even before metafields are populated in the admin.

---

## Theme Check Notes

Running `shopify theme check` from inside the `sections/` folder
produces 0 errors on all five section files.

Two `RemoteAsset` warnings appear on icon images in `how-it-works.liquid`
and `why-love-us.liquid`. These are intentional — icons are stored as
Shopify File metafield references and served from Shopify's CDN. They
cannot use the `asset_url` filter as they are not theme assets. This is
the correct pattern for metafield-driven file references.



## React Preview

In addition to the Shopify Liquid sections, a fully functional React prototype 
was built to visually demonstrate the landing page layout and content structure.

### Tech Stack
- Vite + React
- Plain CSS with CSS Modules (one stylesheet per component)
- Content driven by a single `src/content/data.js` config file

### Project Structure
```
src/
├── components/
│   ├── Button/
│   │   ├── Button.jsx
│   │   └── Button.css
│   ├── Navbar/
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   ├── Hero/
│   │   ├── Hero.jsx
│   │   └── Hero.css
│   ├── HowItWorks/
│   │   ├── HowItWorks.jsx
│   │   └── HowItWorks.css
│   ├── WhyLoveUs/
│   │   ├── WhyLoveUs.jsx
│   │   └── WhyLoveUs.css
│   └── FAQs/
│       ├── FAQs.jsx
│       └── FAQs.css
├── content/
│   └── data.js        ← all content lives here, mirrors Shopify metafields
├── assets/            ← images and icons
├── App.jsx
└── main.jsx
```

### How content is structured

The `data.js` file mirrors the same content structure as the Shopify metafields,
making it easy to see the direct relationship between the two approaches:
```js
hero: {
  heading: "Our product is the best products",   // → page.metafields['hero']['heading']
  subheading: "We deliver fast...",               // → page.metafields['hero']['subheading']
  ctaLabel: "Get Dinner Sorted",                  // → page.metafields['hero']['cta_label']
  image: heroImg                                  // → page.metafields['hero']['image']
}
```

### Running the React preview locally
```bash
npm install
npm run dev
```

Open `http://localhost:5173` to view the page in the browser.

### Key decisions

- **No Tailwind** — plain CSS 
- **CSS Modules** — each component has its own scoped stylesheet to avoid 
  class name conflicts and keep styles maintainable
- **No inline styles** — all styles live in their respective CSS files
- **Responsive** — all sections stack correctly on mobile using CSS Grid 
  and Flexbox with media queries