# Project memory

## Product intent & audience

- TSI (Tchombé Shop · Import): e-commerce/import business connecting China and Cameroon; customers order electronics (in-stock or pre-order from China), pay agreed terms, receive delivery in Cameroon (Yaoundé focus).
- French-first audience with functional EN switcher; mobile-first users are a primary target.
- Business flows: browse catalogue (now with search/filters) → product card/detail → purchase or pre-order via WhatsApp handoff; sourcing requests for products not in catalogue.
- Positioning: premium independent import brand — Swiss editorial design + modern product photography + custom logistics illustration.

## Brand personality & voice

- Editorial, premium, international-import identity; intentional brand graphics, not decoration.
- Natural, consistent French copy; honest claims only — no invented guarantees. Catalogue prices are illustrative/indicative, clearly labeled, to be replaced with real business prices.

## Visual design & UX direction

- Palette: charcoal #171717 (typography), off-white #F7F6F2 (canvas), import green #16834A (actions), warm gold #D5AA42 and red #D63B35 as restrained accents tied to the circular TSI logo.
- Logo: recreated inline SVG circular stamp ("Tchombé Shop · Import" ring, green TSI monogram, red/gold marks). Must not be replaced with generated alternatives.
- Typography: bold editorial display headings, contemporary sans body, small uppercase technical labels.
- Signature "Import Route" language: dotted route lines (Guangzhou→Yaoundé), hand-drawn illustrations, rotating stamps, numbered markers, squiggle arrows, shipping-label motifs, hard offset shadows, asymmetry; charcoal/off-white sections alternate; green sourcing callout.
- Hero: asymmetric tilted-frame photo collage, overlapping route card with redrawn map (red China / green Cameroon markers, gold transit stop, compass rose, translated labels).
- Product cards: visible status badge — "Disponible" / "Précommande"; bold green primary button with hard offset shadow pressing in on hover; quiet "Voir le produit" text link beneath; image clickable; permanent paper label.
- Product detail sheet: bottom sheet on mobile, centered on desktop; formatted FCFA price row between rules; single strong WhatsApp CTA whose text adapts to status; no "Sur devis" for catalogue items.
- Catalogue toolbar (new): instant product search, status filters (Disponible/Précommande), category filters, result counts, clear empty state with reset controls; fully bilingual; styled to match charcoal editorial section.
- Dialog/sheet behavior: Escape-to-close, body scroll lock, visible keyboard focus states.
- Interactions: visible focus states, subtle scroll reveals (reduced-motion respected); avoid generic ecommerce cards, excessive rounded cards, gradients, parallax overload.
- WhatsApp hierarchy: one WhatsApp CTA in nav (no floating button); two hero actions; card CTA green.
- Responsive: deliberate mobile recomposition, stacked collage, full-screen mobile nav, tap-friendly buttons, no horizontal overflow.

## Decisions, constraints & rationale

- Stack per `.bolt/prompt` rules: Next.js App Router, TypeScript, Tailwind, shadcn/ui, Lucide icons, JSX; no extra dependencies; no placeholder/broken images.
- Pricing model: catalogue uses FCFA price fields per product with status field (Disponible/Précommande); consistently formatted; sample prices clearly labeled indicative.
- Full FR/EN i18n via dictionary objects + language provider; FR default; all new strings (including search/filter UI) translated.
- All WhatsApp CTAs use `https://wa.me/237688179712` with pre-filled messages.
- Search/filter layer is client-side over the sample catalogue data; designed to keep working once data moves to Supabase.
- Architecture prepared for future Supabase catalogue; next planned milestone: admin panel for product/order management (data model should accommodate it).
- Quality bar: if it resembles a generic electronics template, rethink composition.

## Open questions & assumptions

- Official TSI logo file still needed to replace the recreated SVG stamp.
- Social links are configurable placeholders; real URLs pending.
- Real product prices to replace illustrative samples; product data source to be defined at Supabase integration.
- Admin panel is the agreed next step — scope/features not yet specified.
- Delivery scope outside Yaoundé to be clarified (FAQ answered generically).
- Whether search/filters should eventually be server-side (Supabase query) rather than client-side is undecided.
- Authentication: none yet; any future credentials (e.g., admin panel) must go in secure storage, never in memory.