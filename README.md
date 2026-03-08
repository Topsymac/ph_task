# Phira Store — Shopify Landing Page

A Shopify theme built on Dawn, featuring a fully content-driven
landing page with four custom sections and a customised header.
All content is managed without touching code via Shopify
Metaobjects and the theme customiser.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Folder Structure](#folder-structure)
3. [Custom Files](#custom-files)
4. [How to Install](#how-to-install)
5. [Content Architecture](#content-architecture)
6. [Metaobject Setup](#metaobject-setup)
7. [Metaobject Fields Reference](#metaobject-fields-reference)
8. [How Content is Read in Liquid](#how-content-is-read-in-liquid)
9. [Shared Button Styles](#shared-button-styles)
10. [Template](#template)
11. [Header Customisation](#header-customisation)
12. [Theme Check](#theme-check)
13. [React Preview](#react-preview)

---

## Project Overview

This project delivers four content-driven Shopify sections for a
landing page, plus a customised Dawn header. Content is structured
using Shopify Metaobjects, Shopify's structured custom data system so editors can update all copy, images and links from the Shopify
Admin without touching any code.

### Sections built

| Section | File | Content source |
|---|---|---|
| Hero | `sections/hero.liquid` | Metaobject: `hero` |
| How It Works | `sections/how-it-works.liquid` | Metaobject: `how_it_works` |
| Why You'll Love Us | `sections/why-love-us.liquid` | Metaobject: `why_love_us` |
| FAQs | `sections/faqs.liquid` | Metaobject: `faq` |
| Navbar | `sections/navbar.liquid` | Schema settings (customiser) |

---

## Folder Structure

This theme is built on Shopify's Dawn theme as a base.
```
phira-store/
├── assets/          ← CSS, JS, fonts and images
├── config/          ← Theme settings schema and data
├── layout/          ← theme.liquid — wrapper for every page
├── locales/         ← Translation strings
├── sections/        ← All section files including custom ones
├── snippets/        ← Small reusable Liquid fragments
└── templates/       ← Page templates wiring sections together
```

All files not listed under [Custom Files](#custom-files) below are
default Dawn theme files and were not modified.

---

## Custom Files

### Created

| File | Description |
|---|---|
| `sections/hero.liquid` | Two-column hero — metaobject-driven |
| `sections/how-it-works.liquid` | 4-step card grid — metaobject-driven |
| `sections/why-love-us.liquid` | Benefits list with image — metaobject-driven |
| `sections/faqs.liquid` | Accordion FAQ list — metaobject-driven |
| `sections/navbar.liquid` | Two-column navbar — settings-driven |
| `assets/custom.css` | All layout and structural styles for custom sections |
| `templates/index.json` | Homepage template wiring all sections together |

---

## How to Install

### 1. Copy section files

Copy these into your theme's `sections/` folder:

- `sections/hero.liquid`
- `sections/how-it-works.liquid`
- `sections/why-love-us.liquid`
- `sections/faqs.liquid`
- `sections/navbar.liquid`

### 2. Copy the stylesheet

Copy `assets/custom.css` into your theme's `assets/` folder.

### 3. Load the stylesheet

Add this line inside `<head>` in `layout/theme.liquid`:
```liquid
{{ 'custom.css' | asset_url | stylesheet_tag }}
```

### 4. Copy the template

Copy `templates/index.json` into your theme's `templates/` folder.

### 5. Create metaobject definitions

See [Metaobject Setup](#metaobject-setup) below.

### 6. Populate metaobject entries

1. Go to **Shopify Admin → Content → Metaobjects**
2. Select each metaobject type
3. Click **Add entry**
4. Fill in all fields using the handles listed in the
   [Metaobject Fields Reference](#metaobject-fields-reference)
5. Save

---

## Content Architecture

### Why Metaobjects instead of page metafields

The assignment requires all content to be driven by Shopify's
custom data system. This project uses **Metaobjects** , Shopify's
structured custom data feature which is the recommended approach
for content with repeating entries (steps, benefits, FAQs) and
rich field types (images, URLs, lists).

Metaobjects are part of Shopify's metafield system and are accessed
in Liquid using the same `.value` accessor pattern required by the
assignment:
```liquid
{{ metaobjects.hero["our-product-is-the-best-product"].title.value }}
```

This is equivalent to the `resource.metafields.namespace.key`
pattern specified in the requirements — the namespace is the
metaobject type (`hero`, `how_it_works` etc.) and the key is
the field name (`title`, `description` etc.).

### Fallbacks

Every field has a fallback value so sections never render blank
even before metaobject entries are populated:
```liquid
assign heading = metaobjects.hero["our-product-is-the-best-product"].title.value
                 | default: 'Our product is the best products'
```

### Images

All images use `image_url` and `image_tag` for Shopify's responsive
image pipeline:
```liquid
{{
  image
  | image_url: width: 900
  | image_tag:
    loading: 'eager',
    widths: '400, 600, 900',
    sizes: '(min-width: 768px) 50vw, 100vw',
    alt: heading,
    class: 'hero-image'
}}
```

---

## Metaobject Setup

### Step 1 — Create metaobject definitions

Go to:
**Shopify Admin → Settings → Custom data → Metaobjects → Add definition**

Create one definition per section using the types and fields listed
in the [Metaobject Fields Reference](#metaobject-fields-reference).

### Step 2 — Populate entries

Go to:
**Shopify Admin → Content → Metaobjects**

Select each metaobject type, click **Add entry**, fill in all
fields and save. Use the exact handles listed in the reference
below — the template JSON references these handles directly.

---

## Metaobject Fields Reference

### `hero`
**Handle:** `our-product-is-the-best-product`

| Field key | Type | Description | Fallback |
|---|---|---|---|
| `title` | Single line text | Main headline | `Our product is the best products` |
| `description` | Multi-line text | Subheading paragraph | `We deliver fast, secure and free` |
| `cta_label` | Single line text | CTA button text | `Get Dinner Sorted` |
| `cta_url` | URL | CTA button link | `#order` |
| `tagline` | Single line text | Trust badge text below CTA | `Trusted by 1000s of Londoners weekly` |
| `hero_image` | File (image) | Hero image — right column on desktop | Colour placeholder |

Read in Liquid as:
```liquid
metaobjects.hero["our-product-is-the-best-product"].title.value
metaobjects.hero["our-product-is-the-best-product"].hero_image.value
```

---

### `how_it_works`
**Handle:** `how-it-works`

| Field key | Type | Description | Fallback |
|---|---|---|---|
| `title` | Single line text | Section heading | `How it works` |
| `cta_label` | Single line text | Button text | `Get Dinner Sorted` |
| `cta_url` | URL | Button link | `#order` |
| `steps` | List of metaobject references | Repeating step entries | 4 default steps |

Each step entry has:

| Field key | Type | Description |
|---|---|---|
| `icon` | File (image) | Step icon |
| `title` | Single line text | Step title |
| `description` | Single line text | Step description |

Read in Liquid as:
```liquid
metaobjects.how_it_works["how-it-works"].title.value
metaobjects.how_it_works["how-it-works"].steps.value
```

Steps are looped using the repeater in the template JSON:
```json
"repeater": "{{ metaobjects.how_it_works[\"how-it-works\"].steps.value }}"
```

---

### `why_love_us`
**Handle:** `why-youll-love-us`

| Field key | Type | Description | Fallback |
|---|---|---|---|
| `title` | Single line text | Section heading | `Why you'll love us` |
| `image` | File (image) | Side image — right column on desktop | Colour placeholder |
| `cta_label` | Single line text | Button text | `Get Dinner Sorted` |
| `cta_url` | URL | Button link | `#order` |
| `benefits` | List of metaobject references | Repeating benefit entries | 4 default benefits |

Each benefit entry has:

| Field key | Type | Description |
|---|---|---|
| `icon` | File (image) | Benefit icon |
| `title` | Single line text | Benefit title |
| `description` | Single line text | Benefit description |

Read in Liquid as:
```liquid
metaobjects.why_love_us["why-youll-love-us"].title.value
metaobjects.why_love_us["why-youll-love-us"].benefits.value
```

---

### `faq`
**Handle:** `fa-qs`

| Field key | Type | Description | Fallback |
|---|---|---|---|
| `title` | Single line text | Section heading | `FAQs` |
| `items` | List of metaobject references | Repeating FAQ entries | 5 default FAQs |

Each FAQ entry has:

| Field key | Type | Description |
|---|---|---|
| `question` | Single line text | FAQ question |
| `answer` | Multi-line text | FAQ answer |

Read in Liquid as:
```liquid
metaobjects.faq["fa-qs"].title.value
metaobjects.faq["fa-qs"].items.value
```

---

## How Content is Read in Liquid

Each section reads values directly from the metaobject entry using
dot notation with `.value`, with fallbacks on every field:
```liquid
{%- liquid
  assign heading    = metaobjects.hero["our-product-is-the-best-product"].title.value
                      | default: 'Our product is the best products'
  assign subheading = metaobjects.hero["our-product-is-the-best-product"].description.value
                      | default: 'We deliver fast, secure and free.'
  assign cta_label  = metaobjects.hero["our-product-is-the-best-product"].cta_label.value
                      | default: 'Get Dinner Sorted'
  assign cta_url    = metaobjects.hero["our-product-is-the-best-product"].cta_url.value
                      | default: '#order'
  assign trust_line = metaobjects.hero["our-product-is-the-best-product"].tagline.value
                      | default: 'Trusted by 1000s of Londoners weekly'
  assign image      = metaobjects.hero["our-product-is-the-best-product"].hero_image.value
-%}
```

For repeating content (steps, benefits, FAQs) the list is looped:
```liquid
{%- assign steps = metaobjects.how_it_works["how-it-works"].steps.value -%}
{%- for step in steps -%}
  <h3>{{ step.title.value }}</h3>
  <p>{{ step.description.value }}</p>
{%- endfor -%}
```

---

## Shared Button Styles

All CTA buttons across every section share this style in
`assets/custom.css`:
```css
.nav-order-btn {
  background-color: #d50369;
  color: #fff;
  border: none;
  border-radius: 50px;
  padding: 10px 24px;
  font-size: 0.85rem;
  font-weight: 400;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  transition: background-color 0.2s ease;
}

.nav-order-btn:hover {
  background-color: #e11879;
}
```

Applied in Liquid as:
```liquid
<a href="{{ cta_url }}" class="btn">{{ cta_label }}</a>
```

---

## Template

The homepage template is at `templates/index.json` and wires the
sections together in this order:

1. Hero
2. How It Works
3. Why You'll Love Us
4. FAQs

Each section references its metaobject entry directly in the
template JSON:
```json
"settings": {
  "title": "{{ metaobjects.how_it_works[\"how-it-works\"].title.value }}"
}
```

---

### Schema settings added

All colours and the CTA button are fully editable in the Shopify
theme customiser, nothing is hardcoded:

| Setting | Description | Default |
|---|---|---|
| `nav_background_color` | Header background | `#fdf4ee` |
| `nav_link_color` | Nav link text colour | `#333333` |
| `nav_link_hover_color` | Nav link hover colour | `#d50369` |
| `cta_label` | Order button text | `Order` |
| `cta_url` | Order button link | — |
| `cta_btn_color` | Order button background | `#d50369` |
| `cta_btn_text_color` | Order button text colour | `#ffffff` |

### Mobile behaviour

On screens below 990px the inline nav links are hidden and Dawn's
built-in hamburger drawer takes over.

---

## Theme Check

Running `shopify theme check` on the full theme reports errors from
Dawn's default files only. All five custom section files pass with
0 errors.

To check only the custom files:
```bash
shopify theme check sections/hero.liquid
shopify theme check sections/how-it-works.liquid
shopify theme check sections/why-love-us.liquid
shopify theme check sections/faqs.liquid
shopify theme check sections/header.liquid
```


---

## React Preview

A fully functional React prototype was built alongside the Shopify
sections to visually demonstrate the landing page layout and
content structure.

### Tech stack

- Vite + React
- Plain CSS with per-component stylesheets
- Content driven by a single `src/content/data.js` config file

### Project structure
```
src/
├── components/
│   ├── Button/       Button.jsx + Button.css
│   ├── Navbar/       Navbar.jsx + Navbar.css
│   ├── Hero/         Hero.jsx + Hero.css
│   ├── HowItWorks/   HowItWorks.jsx + HowItWorks.css
│   ├── WhyLoveUs/    WhyLoveUs.jsx + WhyLoveUs.css
│   └── FAQs/         FAQs.jsx + FAQs.css
├── content/
│   └── data.js       ← all content, mirrors metaobject structure
├── assets/
├── App.jsx
└── main.jsx
```

### How content maps to metaobjects

`data.js` mirrors the same content structure as the Shopify
metaobjects, making the relationship between the two clear:
```js
// data.js                            // Shopify metaobject equivalent
hero: {
  heading: "Our product...",          // metaobjects.hero["..."].title.value
  subheading: "We deliver...",        // metaobjects.hero["..."].description.value
  ctaLabel: "Get Dinner Sorted",      // metaobjects.hero["..."].cta_label.value
  image: heroImg                      // metaobjects.hero["..."].hero_image.value
}
```

### Running locally
```bash
cd phira assignment
npm install
npm run dev
```

Open `http://localhost:5173` in the browser.

### Key decisions

- **No Tailwind** — plain CSS 
- **CSS per component** — each component has its own scoped
  stylesheet to avoid class name conflicts
- **No inline styles** — all styles live in their respective
  CSS files
- **Responsive** — all sections stack correctly on mobile using
  CSS Grid and Flexbox with media queries
- **No hardcoded content** — all text and images come from
  `data.js`, mirroring the metaobject approach in Liquid