# Project memory

## Product intent & audience

- TSI (Tchombé Shop · Import): e-commerce/import business connecting China and Cameroon; customers order electronics (in-stock or pre-order from China), pay agreed terms, receive delivery in Cameroon (Yaoundé focus).
- French-first audience with functional EN switcher; mobile-first users are a primary target.
- Business flows: browse catalogue → product card/detail → purchase or pre-order via WhatsApp handoff; sourcing requests for products not in catalogue.
- Positioning: premium independent import brand — Swiss editorial design + modern product photography + custom logistics illustration.

## Brand personality & voice

- Editorial, premium, international-import identity; intentional brand graphics, not decoration.
- Natural, consistent French copy; honest claims only — no invented guarantees. Catalogue prices are illustrative/indicative, clearly labeled, to be replaced with real business prices.

## Visual design & UX direction

- Palette: charcoal #171717 (typography), off-white #F7F6F2 (canvas), import green #16834A (actions), warm gold #D5AA42 and red #D63B35 as restrained accents tied to the circular TSI logo.
- Logo: recreated inline SVG circular stamp ("Tchombé Shop · Import" ring, green TSI monogram, red/gold marks). Must not be replaced with generated alternatives.
- Typography: bold editorial display headings, contemporary sans body, small uppercase technical labels.
- Signature "Import Route" language: dotted route lines (Guangzhou→Yaoundé), hand-drawn illustrations, rotating stamps, numbered markers, squiggle arrows, shipping-label motifs, hard offset shadows, asymmetry; charcoal/off-white sections alternate; green sourcing callout.
- Hero: asymmetric tilted-frame photo collage (smartphone + headphones with "Audio · Informatique" tag), overlapping route card with redrawn map (red China / green Cameroon markers, gold transit stop, compass rose, translated labels).
- Product cards: visible status badge — "Disponible" (in-stock) or "Précommande" (pre-order); primary action always visible — bold green button with hard offset shadow that presses in on hover; quiet "Voir le produit" text link beneath; image clickable; permanent paper label for touch affordance.
- Product detail sheet: slides up from bottom on mobile, centered on desktop; product photo, brand/model, status tag, formatted price row between rules; single strong WhatsApp CTA; hard-shadow button style consistent with cards.
- Pricing display: every product shows a formatted FCFA amount on cards and detail sheets; WhatsApp action text adapts to product status. No more "Sur devis" phrasing for catalogue items; FAQ language updated to match.
- Dialog/sheet behavior: Escape-to-close, body scroll lock, visible keyboard focus states on all controls.
- Interactions: visible focus states on CTAs/links, subtle scroll reveals (reduced-motion respected); avoid generic ecommerce cards, excessive rounded cards, gradients, parallax overload.
- WhatsApp hierarchy: one WhatsApp CTA in nav (no floating button); two main hero actions; card CTA is green matching action palette.
- Responsive: deliberate mobile recomposition, stacked collage, full-screen mobile nav, tap-friendly buttons, no horizontal overflow.

## Decisions, constraints & rationale

- Stack per `.bolt/prompt` rules: Next.js App Router, TypeScript, Tailwind, shadcn/ui, Lucide icons, JSX; no extra dependencies; no placeholder/broken images.
- Pricing model changed: not all products are pre-order; catalogue uses FCFA price fields per product with status field (Disponible/Précommande). Prices formatted consistently; sample catalogue uses clearly labeled indicative prices.
- Card/CTA upgrades were incremental — existing visual language (charcoal borders, offset shadows, editorial type) preserved; WhatsApp messages pre-filled with product name, action adapted per status.
- Full FR/EN i18n via dictionary objects + language provider; FR default; all new strings translated.
- All WhatsApp CTAs use `https://wa.me/237688179712` with pre-filled messages.
- Architecture prepared for future Supabase catalogue; next planned milestone: admin panel for product/order management (data model should accommodate it).
- Quality bar: if it resembles a generic electronics template, rethink composition; refine execution without sacrificing uniqueness.

## Open questions & assumptions

- Official TSI logo file still needs to be supplied to replace the recreated SVG stamp.
- Social links are configurable placeholders; real URLs pending.
- Real product prices to replace illustrative samples; product data source to be defined at Supabase integration.
- Admin panel design is the agreed next step — scope and features not yet specified.
- Delivery scope outside Yaoundé to be clarified (FAQ answered generically).
- Authentication requirements: none yet; any future credentials (e.g., admin panel) must go in secure storage, never in memory.