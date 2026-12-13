# Project memory

## Product intent & audience

- TSI (Tchombé Shop · Import): e-commerce/import business connecting China and Cameroon; customers pre-order electronics from China, pay an agreed deposit, receive delivery in Cameroon (Yaoundé focus).
- French-first audience with functional EN switcher; mobile-first users are a primary target.
- Business flows: browse catalogue → product card/detail/pre-order → WhatsApp handoff; sourcing requests for products not in catalogue.
- Positioning: premium independent import brand — Swiss editorial design + modern product photography + custom logistics illustration.

## Brand personality & voice

- Editorial, premium, international-import identity; intentional brand graphics, not decoration.
- Natural, consistent French copy; honest claims only — no invented numbers, guarantees, or real prices (prices shown as "Sur devis"/placeholders).

## Visual design & UX direction

- Palette: charcoal #171717 (typography), off-white #F7F6F2 (canvas), import green #16834A (actions), warm gold #D5AA42 and red #D63B35 as restrained accents tied to the circular TSI logo.
- Logo: recreated inline SVG circular stamp ("Tchombé Shop · Import" ring, green TSI monogram, red/gold marks). Must not be replaced with generated alternatives.
- Typography: bold editorial display headings, contemporary sans body, small uppercase technical labels.
- Signature "Import Route" language: dotted route lines (Guangzhou→Yaoundé), hand-drawn illustrations, rotating stamps, numbered markers, squiggle arrows, shipping-label motifs, hard offset shadows, asymmetry; charcoal/off-white sections alternate; green sourcing callout.
- Hero: asymmetric tilted-frame photo collage (smartphone + headphones with "Audio · Informatique" tag), overlapping route card with redrawn map (red China / green Cameroon markers, gold transit stop, compass rose, translated labels).
- Product cards (current focus): primary action always visible — bold green "Précommander sur WhatsApp" button with hard offset shadow that presses in on hover; quiet "Voir le produit" text link beneath; image clickable; former hover-only badge replaced by permanent paper label so click affordance works on touch.
- Product detail sheet: slides up from bottom on mobile, centered on desktop; product photo, brand/model, pre-order tag, price row "Sur devis" between rules; copy explains quote-first flow and individual deposit; single strong WhatsApp CTA; hard-shadow button style consistent with cards.
- Dialog/sheet behavior: Escape-to-close, body scroll lock, visible keyboard focus states on all controls.
- Interactions: visible focus states on CTAs/links, subtle scroll reveals (reduced-motion respected); avoid generic ecommerce cards, excessive rounded cards, gradients, parallax overload.
- WhatsApp hierarchy: one WhatsApp CTA in nav (no floating button); two main hero actions; card CTA is green matching action palette.
- Responsive: deliberate mobile recomposition, stacked collage, full-screen mobile nav, tap-friendly buttons, no horizontal overflow.

## Decisions, constraints & rationale

- Stack per `.bolt/prompt` rules: Next.js App Router, TypeScript, Tailwind, shadcn/ui, Lucide icons, JSX; no extra dependencies; no placeholder/broken images.
- Card/CTA upgrade was incremental — existing visual language (charcoal borders, offset shadows, editorial type) preserved; WhatsApp messages pre-filled with product name for pre-orders.
- Full FR/EN i18n via dictionary objects + language provider; FR default; all new card/sheet strings translated.
- All WhatsApp CTAs use `https://wa.me/237688179712` with pre-filled messages (pre-order dialog, card CTA, sourcing, final CTA).
- Architecture prepared for future Supabase catalogue, product-management dashboard, and order management.
- Quality bar: if it resembles a generic electronics template, rethink composition; refine execution without sacrificing uniqueness.

## Open questions & assumptions

- Official TSI logo file still needs to be supplied to replace the recreated SVG stamp.
- Social links are configurable placeholders; real URLs pending.
- Currency, actual pricing model, and product data source (currently illustrative samples with "Sur devis") to be defined at Supabase integration.
- Exact deposit/payment terms agreed individually per customer; copy stays generic on amounts.
- Delivery scope outside Yaoundé to be clarified (FAQ answered generically).
- Authentication requirements: none yet; any future credentials must go in secure storage, never in memory.