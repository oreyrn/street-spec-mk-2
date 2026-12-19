# Street Spec Detailing: brand.md

Design system for the Street Spec Detailing website. Built from the supplied logo, price-list slides, booking slides, customer reviews and job photography. Follow the hex codes and values literally.

**Before build, confirm:** (1) the service area (reviews mention Alberton, Gauteng, but no suburb is stated anywhere; the base location is also unstated), (2) the final booking form URL, (3) a vector (SVG) logo if one exists.

---

## 1. Brand Identity & Creative Direction

**Personality:** A street-culture garage with a precision workshop's discipline. Confident, a bit rebellious, but meticulous. The logo says it: a distressed brush-stroke wordmark (street) over a spaced, technical tagline (spec/precision). The site should feel the same: raw energy in the headlines, exact and orderly in the detail.

**Aesthetic:** Black-first, like a car photographed in a dark studio, with electric cyan as the only loud colour. White type on black, cyan used like a light strip or LED accent. Price and service information sits on white panels, as in the brand's own Instagram slides, which gives the "spec sheet" look. Photography leads; the cars do the talking.

**Visual references (taken from the assets):**
- The logo's black car with cyan stripes and cyan headlight halos. Echo it with thin cyan lines and glows used sparingly.
- The Instagram price slides: black background, faint outlined bubble pattern, white spec cards with heavy bold titles.
- Real job photos: parked on face-brick paving in the sun, always with the **STREET SPEC DETAILING number plate** visible. This plate is the brand signature; it proves the work is real.
- Spec-sheet logic: hatch/sedan vs SUV/bakkie columns, checklists, "Ideal for" lines.

**How to differentiate:**
- Lead with **mobile convenience** ("We come to you") as a structural idea, not a banner: show a service-area/call-out explainer (0-10 km free, then R70 per additional 10 km) near the hero and booking.
- Present packages as a **spec sheet comparison**, not three identical pricing cards.
- Use real customer cars (BMW 320d, Audi A1, Yaris, a 1997 Honda, a Golf) to show range: premium, daily and classic. Street Spec detailing is not only for luxury cars.
- Use the review language ("looks brand new inside and out", "attention to detail") as proof, set as typography, not as a carousel of boxed testimonials.

**Avoid:**
- Chrome/silver "luxury dealership" minimalism, gold accents, or white-dominant pages.
- Generic stock imagery (the supplied stock shots of the polisher, ceramic wipe and blue-taped hood are placeholders only; use sparingly and never as hero images).
- Neon-gaming overload, glitch effects, carbon-fibre textures, flame graphics.
- Purple/pink gradients, soft pastel "spa" styling.
- Stock "sparkle" icons, fake lens flares, fake review badges.

---

## 2. Brand Voice & Tone

- **Direct and specific, never salesy.** Write like a skilled detailer talking to a car owner: short sentences, real process words (snow foam, clay bar, 1-stage polish, panel-by-panel inspection) and real prices. Say what is done and what it costs. Use "we come to you" in plain language and give honest limits ("results vary with paint condition and defect depth", "price may increase with vehicle condition").
- **Confident with a street edge, warm in service.** Headlines may be punchy and uppercase ("Showroom finish. At your driveway."); body copy is friendly and plain. Address the reader as "you", the business as "we". Light slang is fine in headlines, not in booking terms or pricing notes.
- **Persuade with proof, not hype.** Let reviews, before/afters and checklists do the selling. Use each phrase once; do not repeat "showroom", "premium" or "perfection" in every section (limit: tagline once in the hero, once in the footer). No superlatives such as "best in South Africa", no guarantees of results, no keyword stuffing (mention the service name once per section, naturally, and vary location references).

**Approved lines (use verbatim):** "Where clean meets perfection." / "Premium car care at your convenience. We come to you, delivering a showroom finish, every time."

---

## 3. Color Palette

Derived from the logo (black field, cyan "SPEC", grey "DETAILING"), the price-list header gradient (cyan to royal blue) and the number plate blue.

| Role | Hex | Source / use |
|---|---|---|
| Primary (brand cyan) | `#2EC4F1` | "SPEC" lettering, stripes. Buttons, key links, active states, price highlights |
| Secondary (royal blue) | `#1F5FD6` | Right end of the price-list banner gradient and plate blue. Secondary buttons, link hover, one-off dividers |
| Accent (aqua light) | `#6BE3EA` | Left end of the banner gradient. Tiny highlights only: focus rings, hover glints, the current-step marker |
| Background | `#050607` | Main page (near-black, slightly softer than pure `#000` for text legibility) |
| Surface | `#0E1215` | Raised sections, forms, footer |
| Surface light (spec panels) | `#FFFFFF` | Pricing/spec panels, mirroring the Instagram slides. Text on these: `#0A0A0A` |
| Primary text | `#FFFFFF` | Headings and body on dark |
| Muted text | `#9AA5B4` | Taken from the grey "DETAILING" lettering. Captions, helper text |
| Borders | `#1E262D` | Dividers and input outlines on dark (`#D9DEE4` on white panels) |

**Distribution (approx.):** 70% near-black (`#050607`/`#0E1215`), 15% white (type and spec panels), 10% muted grey, **5% or less cyan**. Cyan must stay scarce so it reads as a highlight. Blue appears only in gradients with cyan (buttons or a thin rule: `linear-gradient(90deg,#6BE3EA,#1F5FD6)`), never as a large fill. Red is not a brand colour; use it only for form errors (`#FF5C5C`).

**Contrast:** Cyan on black passes AA. Do not put cyan text on white; use `#0A0A0A` or `#1F5FD6` there.

---

## 4. Typography (Google Fonts)

- **Headings:** **Barlow Condensed**, 700 and 800, uppercase, optionally *italic* for hero and section words only (echoes the slanted brush logo). Condensed and automotive without copying the brush texture.
- **Body:** **Inter**, 400 / 500 / 600. Neutral and legible for long checklists and prices.
- **Accent (optional, eyebrow labels only):** **Michroma** 400, uppercase, wide tracking, to match the spaced "WHERE CLEAN MEETS PERFECTION" tagline. Max one eyebrow per section. Skip it if it feels busy.

**Scale (desktop / mobile):**

| Style | Desktop | Mobile | Weight | Line-height | Letter-spacing |
|---|---|---|---|---|---|
| H1 | 80px | 46px | 800 | 0.95 | 0.01em |
| H2 | 52px | 34px | 700 | 1.0 | 0.01em |
| H3 | 32px | 26px | 700 | 1.1 | 0.02em |
| H4 | 22px | 20px | 600 | 1.2 | 0.03em |
| Body large | 19px | 17px | 400 | 1.6 | 0 |
| Body | 17px | 16px | 400 | 1.6 | 0 |
| Small | 14px | 14px | 400 | 1.5 | 0.01em |
| Eyebrow (Michroma) | 12px | 11px | 400 | 1.3 | 0.22em |
| Button | 15px | 15px | 600 (Inter) | 1 | 0.06em, uppercase |
| Price figures | 44px | 36px | 800 (Barlow Condensed) | 1 | 0 |

Rules: headings uppercase, body sentence case. Max line length 65 characters for body copy. Keep a heading to two lines on mobile. Do not use italic body text. Use tabular numbers (`font-variant-numeric: tabular-nums`) for prices.

---

## 5. Layout & Spacing Philosophy

- **Approach:** Full-bleed dark sections, with photography allowed to run edge to edge. Layouts should vary section to section: split hero, asymmetric image/text, a horizontal service-comparison table, a masonry-style gallery, a single full-width quote. Do not repeat "heading + 3 cards" more than once on the whole site.
- **Container:** max-width **1200px**, 24px side padding on mobile, 48px on desktop. Text blocks max 680px. Full-bleed media and the gallery may exceed the container (up to 1440px).
- **Section spacing:** 120px vertical on desktop, 72px on mobile. Tighter (64px / 48px) between related blocks such as a table and its notes. Use density deliberately: pricing and checklists are compact (12px row gaps); hero, reviews and the gallery get generous space.
- **Grid:** 12-column on desktop, 24px gutter. Common splits: 7/5 and 5/7 (image/text alternating), 4/4/4 only for short facts. Mobile is single column; spec comparison tables collapse into stacked blocks, not sideways-scroll tables.
- **Image-to-text balance:** about 60/40 in favour of imagery on the homepage. Every section needs a real photo or a real spec panel; never text-only pages of marketing prose.
- **Desktop vs mobile:** Most visitors will arrive from Instagram/TikTok/WhatsApp on a phone. Design mobile first: sticky bottom bar with "Book now" and "WhatsApp" (tap targets min 48px), hero visible without scrolling, prices readable without zooming.
- **Page order (suggested):** Hero (video loop, headline, book CTA) → how mobile detailing works (call-out radius) → packages as spec sheet (wash, valet, deep interior, paint correction, ceramic) → add-ons → work gallery with before/after → review quotes → maintenance plans → booking process & FAQ → contact/footer.

---

## 6. Image & Video Direction

**Principle:** Use the real job photos. They are mostly portrait, shot outdoors on brick paving, with the Street Spec plate in frame. Respect their proportions; do not force a single ratio.

**Asset notes and handling:**

| Asset | Notes | Treatment |
|---|---|---|
| BMW 320d (white, M Sport) photos, plus interior carpet | Portrait ~11:12; strong detail shots (tail lights, headlight, carpet) | Hero/feature. Show full set as a gallery group |
| Audi A1 (grey, plate visible) | Portrait ~3:4; excellent reflections | Hero candidate, rear-quarter with wheel works as a detail crop |
| Toyota Yaris (white, 17" wheels) | Portrait 3:4, 4 photos | Use to show everyday cars get the same finish |
| Headlight before/after | Pre-composed vertical stack 2:3 | Display uncropped, with "Before"/"After" labels |
| Product shot (DetailEase All Purpose Cleaner, sprayer, bucket) | Portrait 3:4 | "Products we use" strip, small |
| Stock images (ceramic wipe, polisher, taped hood) | Generic, higher polish than real work | Secondary use only (service intro thumbnails); never in hero or gallery |
| Videos (detail in progress ×3, Audi ×1, Yaris ×2) | Process and result clips | See video rules below |
| Logo (black bg JPG, transparent PNG) | See logo notes below | |

**Logo:** use `logo-original.jpg` on black backgrounds (header, hero, footer). The transparent PNG has rough, light edge fringing, so only use it on dark surfaces and check it at 2× zoom; ask the owner for an SVG. Never place the logo on white, never recolour or stretch it. Header height 40px mobile / 52px desktop (keeps the 2:1 proportion). Provide a favicon from the "SS" bucket emblem (cyan ring, `#2EC4F1`).

**Aspect ratios and cropping:**
- Gallery: preserve natural ratios (masonry/columns), not uniform squares. Allowed ratios: 4:5, 3:4, 1:1, 16:9.
- Hero: 16:9 on desktop, 4:5 portrait crop on mobile (use `object-position` to keep the car and plate in frame; the plate sits low-centre, so use `object-position: center 65%` for front shots).
- `object-fit: cover` for hero, section backgrounds and gallery thumbnails with controlled ratios. `object-fit: contain` for the before/after headlight image, logos, product shots and any lightbox view. Never crop away the plate, wheels or tail lights.
- Compositions to prefer: low three-quarter car angles, tight detail macros (tail lights, headlights, paint reflections), interior carpet/dash shots. Avoid cluttered backgrounds when selecting hero shots.

**Gallery:** a 3-column masonry on desktop, 2 on mobile, 12px gap, no borders, 4px radius. Click opens a lightbox (contain, dark overlay `rgba(5,6,7,.95)`). Group by vehicle (BMW, Audi, Yaris) with a short caption such as "BMW 320d: full valet + hand polish".

**Before/After:** large single-column pair or slider with handle (cyan `#2EC4F1`, 2px line, 40px circular handle), labelled "Before" / "After" in 12px Michroma on small black pills. Use the headlight pair and the paint-swirl image only where relevant to the service described. Do not stage fake before/afters.

**Video:** hero background video (muted, loop, `playsinline`, 8-12 seconds, poster image, under 4 MB compressed, with a reduced-motion fallback to the poster). Process clips go inside the relevant service sections, tap-to-play with sound off by default and a visible play button. Never autoplay more than one video at a time. Keep original portrait orientation for phone clips: show them at max 420px width beside text rather than stretched across the page.

**Reviews:** do not embed the Google screenshots (they show customer details). Recreate review text as typography with first name and "Google review". Confirm the owner is happy to quote them.

---

## 7. UI Components & Interaction Rules

**Global:** radius **4px** for buttons, inputs, images (sharp and technical, not pill-shaped). 8px max on large panels. Spacing unit 8px.

**Buttons**
- Primary: height 52px (44px compact), padding 0 28px, background `#2EC4F1`, text `#050607`, Inter 600, uppercase, 0.06em tracking. Hover: background `#6BE3EA`, translateY(-1px). Active: translateY(0), background `#1FA8D3`.
- Secondary: transparent, 1.5px border `#FFFFFF`, white text. Hover: border and text `#2EC4F1`.
- Text link: cyan, 1px underline offset 4px; hover underline thickness 2px.
- On white panels: primary stays cyan with dark text; secondary uses `#0A0A0A` border.
- One primary button per viewport. Always label specifically: "Book a mobile detail", "Get a quote", "WhatsApp us".

**Navigation:** sticky, height 72px desktop / 60px mobile, background `rgba(5,6,7,.9)` with `backdrop-filter: blur(8px)`, 1px bottom border `#1E262D`. Logo left, links centre/right (Inter 500, 14px, uppercase, 0.08em), "Book now" primary button far right. Active link: 2px cyan underline. Mobile: hamburger (44px target) opens a full-height dark panel with large Barlow Condensed links (32px), phone/WhatsApp and Book button pinned at the bottom. Plus a persistent bottom action bar on mobile (Book / WhatsApp / Call).

**Containers and cards:** use sparingly. Default content has no box, just space and a 1px divider. Where a container is needed (pricing/spec): white `#FFFFFF` panel, 8px radius, 32px padding, 4px cyan top rule, title Barlow Condensed 28px, price 44px. No drop shadows; separate panels with space.

**Spec table (packages):** the core component. Columns: Package | Ideal for | Hatch/Sedan | SUV/Bakkie, with an expandable "What's included" row (checklist, cyan tick `✓`). Mark monthly plans as "/ month" with a small badge. Keep the price figures consistent in size.

**Forms and inputs:** height 52px, background `#0E1215`, border 1px `#1E262D`, radius 4px, text white, placeholder `#9AA5B4`, 16px (prevents iOS zoom). Focus: border `#2EC4F1` plus 3px ring `rgba(46,196,241,.25)`. Labels above fields, 13px, uppercase 0.08em. Error: border `#FF5C5C`, message 13px below. Booking form fields: service, vehicle type (Hatch/Sedan or SUV/Bakkie), make/model, address, preferred date, photos upload (required by the business for quotes), phone/WhatsApp. Include a note: "50% deposit confirms your booking."

**Badges and labels:** 11px Michroma or Inter 600 uppercase, padding 6px 10px, radius 2px. Variants: cyan outline (default), solid cyan with dark text ("Most booked", only if true), grey outline ("Quote after assessment").

**Borders/dividers:** 1px `#1E262D`. Section accent divider: 2px × 64px cyan bar above eyebrow labels. Optional faint outlined-bubble pattern (as in the Instagram slides) only on the hero or footer at max 6% opacity, never behind text-heavy areas.

**States:** hover transitions 200ms; focus-visible outline 2px `#6BE3EA`, offset 3px, on every interactive element; disabled opacity 0.4.

**Interactive elements:** FAQ accordions (plus/minus icon, 250ms height), call-out distance explainer (simple radius diagram: 0-10 km free, then R70 per additional 10 km), vehicle-type toggle (Hatch/Sedan | SUV/Bakkie) that switches all prices on the page at once.

---

## 8. Motion & Animation

- **Philosophy:** quick, controlled and smooth, like wiping a panel: no bouncing, spinning or flashy effects.
- **Speed:** micro interactions 150-200ms; panels and accordions 250-300ms; scroll reveals 500ms.
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out) for entrances; `ease-in-out` for toggles.
- **Scroll reveal:** fade + 16px upward translate, once only, using IntersectionObserver (threshold 0.15). Stagger children by 60ms, max 4 items. Do not animate body text paragraphs one by one. Do not re-trigger on scroll up.
- **Hover:** buttons lift 1px; gallery images scale 1.03 over 400ms inside an overflow-hidden container; links animate underline thickness. Cyan glow on hover only for the primary CTA (`box-shadow: 0 0 0 4px rgba(46,196,241,.2)`).
- **Image transitions:** lightbox cross-fade 250ms. The before/after slider follows the pointer with no easing lag.
- **Hero:** optional slow 8s zoom (1.0 to 1.05) on the poster image only if there is no video.
- **Mobile:** disable hover transforms and parallax; reduce reveal distance to 8px; avoid heavy video on slow connections (use poster with `preload="none"`).
- **Accessibility:** wrap all motion in `@media (prefers-reduced-motion: reduce)` with transitions removed and content visible immediately.

---

## 9. Design Do's & Don'ts

**Do**
- Keep black, white and cyan as the only dominant colours; use cyan as an accent in every section but never as a large fill.
- Show real cars with the Street Spec plate in frame, and keep original proportions.
- Present prices clearly, always with both vehicle sizes, and show the conditions that can change the price (heavy soiling, pet hair, severe staining, specialised correction).
- Keep a natural hierarchy: eyebrow → H2 → one-sentence intro → content → single CTA.
- Use consistent 4px radii, 8px spacing, the same button styles and the same tick icon for checklists.
- Mention the practical requirements honestly: customers must provide water and electricity, call-out fee, 50% deposit confirms booking, 30 days' notice for maintenance plan cancellation, weather rescheduling.
- Use consistent labelling: "Hatch/Sedan" and "SUV/Bakkie" (as in the price list).
- Provide a visible WhatsApp/phone route: Faeez 068 557 0635, Tianna 072 203 0791. Links: Instagram `streetspecdetailing.sa`, TikTok `street.spec.detailing.sa`, website `streetspec.co.za`.

**Don't**
- Don't wrap every section in cards or boxes; rely on spacing and dividers.
- Don't use the same "icon + title + paragraph" three-column block repeatedly.
- Don't use generic automotive templates (speedometer icons, chequered flags, chrome gradients, stock photos of unknown cars).
- Don't add decorative gradients or shadows beyond the single cyan-to-blue rule and the CTA focus ring.
- Don't crop through plates, wheels or lights; don't stretch portrait images into landscape banners.
- Don't add extra decorative elements (bubbles on every section, floating shapes, sparkle icons, emoji).
- Don't copy the long Instagram slide text blocks into the site unedited: condense into scannable checklists with expandable detail.
- Don't repeat marketing blocks (e.g. multiple "Why choose us" sections); one trust section built from reviews and process is enough.
- Don't invent claims, awards, years in business, product brands or warranty terms not in the assets. Ceramic durability must carry the owner's wording: it "depends on the coating selected, vehicle usage, environmental conditions and maintenance."

---

## Appendix: Service & Price Reference (from "Official Pricelist 2026")

Prices in ZAR. Hatch/Sedan | SUV/Bakkie.

**One-off services**
- Standard Mobile Wash & Go: R400 | R500 (exterior wash, wax, interior vacuum and wipe-down)
- Full Mini Valet: R750 | R850 (detailed exterior, hand polish with 3-month ceramic nanoguard, fuller interior)
- Deep Interior Clean & Express Exterior Valet: R1500 | R1600 (seat/carpet extraction, odour removal, leather and steam conditioning)
- Full Interior + Exterior Valet: R2000 | R2500 (includes standard machine polish, spare wheel cleaned)
- 1-Stage Paint Correction & Polish: R3000 | R3500 (price may increase with condition, size and correction level)
- Full Machine Polish and Ceramic: R8000 | R9000 (multi-stage correction, headlight/taillight restoration, ceramic coating)

**Monthly maintenance plans** (first month upfront; 30 days' notice to cancel)
- Maintenance Wash: R550 | R650 per month
- Executive Care: R850 | R950 per month (includes Maintenance Wash plus hand polish and detailing)
- Premium Detail: R1250 | R1500 per month (includes 3-month ceramic protection at the maintenance interval)

**Add-ons**
- Clay Bar Treatment R350 · Hand Polish R500 · Engine Bay Deep Clean & Dressing R350 · Headlight Restoration R500/pair · Machine Polish R1000 · Pet Hair / Excessive Hair Removal: quote after assessment

**Call-out:** 0-10 km free; R70 per additional 10 km.
**Booking:** website or Instagram → Google booking form → review → confirmation by WhatsApp/email → 50% deposit and proof of payment → remaining 50% on completion. Appointment is approved only once the deposit is received.

*Content flag for the owner:* on the Add-ons slide, the Engine Bay description repeats the Hand Polish text. Write a correct engine-bay description before launch.
