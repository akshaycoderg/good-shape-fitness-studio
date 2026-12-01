# GOOD SHAPE — Health & Fitness Studio, Lakhimpur Kheri

A single-page gym website built with Next.js 16, React 19 and Tailwind CSS 4.

**Live site:** https://good-shape-fitness-studio.vercel.app

## Brand

- **Name:** GOOD SHAPE (Health & Fitness Studio)
- **Category:** Unisex gym & fitness studio
- **Phone / WhatsApp:** +91 88875 97428
- **Instagram:** [@goodshape.hfs](https://www.instagram.com/goodshape.hfs/)
- **Location:** Kheri Road, Near Vikas Bhawan and Style Bazaar, Maharaj Nagar, Lakhimpur, Uttar Pradesh – 262701, India
- **Hours:** Monday–Saturday 6:00 AM – 10:00 PM · Sunday closed

## What to edit

| Content | File |
| --- | --- |
| Name, phone, WhatsApp, Instagram, address, hours, map | `lib/site.ts` |
| About copy | `lib/site.ts` → `aboutParagraphs` |
| Programs, amenities and reasons to choose GOOD SHAPE | `lib/site.ts` → `programs`, `amenities`, `whyChoose` |
| Membership plans, features and WhatsApp messages | `lib/site.ts` → `plans` |
| Trainer demo profiles | `lib/site.ts` → `trainers` |
| Google reviews | `lib/site.ts` → `reviews` |
| Gallery images and captions | `lib/site.ts` → `gallery` |
| Before/after slider pairs | `lib/site.ts` → `results` and `public/images/results/` |
| Global colours and typography | `app/globals.css` |
| Metadata / JSON-LD | `app/layout.tsx` |

### Membership / WhatsApp

No verified membership prices were provided, so every plan displays **Contact for Pricing**. Each plan has its own pre-filled WhatsApp message. The helper `whatsappUrl(message)` encodes the message and opens `https://wa.me/918887597428` in a new tab.

### Images

- The five studio photographs supplied by the business are used for the About image, the gallery and the program cards.
- `public/images/hero.jpg` is intentionally unchanged (the hero photograph was requested to stay as-is).
- `about.jpg`, `gallery-1.jpg` … `gallery-5.jpg` and `program-1.jpg` … `program-7.jpg` are generated from those supplied photographs.
- Gallery slots 6–8, the trainer cards and the bottom CTA background use the template photography.

### Before/after results slider

The Results section (after the Gallery) has three draggable comparison cards. Each card reads a **before** and **after** image from `public/images/results/` (`before-1.jpg` / `after-1.jpg`, and so on). The current files are generated demo visuals and are clearly labelled **Demo**.

To show real results, overwrite those six JPGs with real member before/after photos (same orientation, roughly 4:5 portrait) after getting written consent. No code changes are needed. Labels, focus text and card order live in `lib/site.ts` → `results`.

### Reviews

The three reviews shown are reproduced from Google Reviews as supplied (Parth Pandey, Arya Mehrotra, Iqra Siddiqui). No numeric rating or review count is displayed because none was supplied.

## Run locally

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to the production URL so canonical metadata, `robots.txt` and `sitemap.xml` use the correct domain. Deploy with Vercel:

```bash
vercel --prod
```
