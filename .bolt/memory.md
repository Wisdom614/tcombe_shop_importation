# Project memory

## Product intent & audience

- TSI (Tchombé Shop · Import): e-commerce/import business connecting China and Cameroon; customers pre-order electronics from China, pay an agreed deposit, receive delivery in Cameroon (Yaoundé focus).
- French-first audience with functional EN switcher; mobile-first users are a primary target.
- Business flows: browse catalogue → product detail/pre-order → WhatsApp handoff; sourcing requests for products not in catalogue.
- Positioning aspired to in hero refinement: premium independent import brand — Swiss editorial design + modern product photography + custom logistics illustration.

## Brand personality & voice

- Editorial, premium, international-import identity; intentional brand graphics, not decoration.
- Natural, consistent French copy; honest claims only — no invented numbers, guarantees, or real prices (prices shown as "Sur devis"/placeholders).

## Visual design & UX direction

- Palette: charcoal #171717 (typography), off-white #F7F6F2 (canvas), import green #16834A (actions), warm gold #D5AA42 and red #D63B35 as restrained accents tied to the circular TSI logo.
- Logo: no file was uploaded, so a crafted inline SVG circular stamp was recreated ("Tchombé Shop · Import" ring, green TSI monogram, red/gold marks). Must not be replaced with generated alternatives.
- Typography: bold editorial display headings, contemporary sans body, small uppercase technical labels; oversized expressive headline with controlled line breaks/measure.
- Signature "Import Route" language: dotted route lines (Guangzhou→Yaoundé), hand-drawn plane/package/search illustrations, rotating stamps, numbered markers, squiggle arrows, shipping-label motifs, hard offset shadows, asymmetry; charcoal and off-white sections alternate; green sourcing callout.
- Hero (refined): asymmetric collage of two overlapping tilted-frame product photos (smartphone main + headphones/audio with "Audio · Informatique" tag and gold shadow) to signal sourcing beyond phones; route card overlaps photo on desktop with redrawn map — equal-weight red (China) and green (Cameroon) markers, quieter gold transit stop, compass rose, realigned labels, all strings translated; small Guangzhou→Yaoundé annotation ties copy to graphic.
- Interactions: visible keyboard focus states on hero CTAs/links, subtle scroll reveals (reduced-motion respected); avoid generic ecommerce cards, excessive rounded cards, gradients, parallax overload.
- WhatsApp hierarchy: one WhatsApp CTA in nav (floating yellow button removed); two main hero actions kept.
- Responsive: deliberate mobile recomposition — stacked collage with clear spacing, nothing covering text/actions, full-screen mobile nav, tap-friendly buttons, no horizontal overflow.

## Decisions, constraints & rationale

- Stack per `.bolt/prompt` rules: Next.js App Router, TypeScript, Tailwind, shadcn/ui, Lucide icons, JSX; no extra dependencies; no placeholder/broken images.
- Hero refinement was incremental, not a rebuild — existing components preserved, route map extracted as reusable component, final-CTA route map hidden from screen readers.
- Full FR/EN i18n via dictionary objects + language provider; FR default; route-card strings fully translated.
- All WhatsApp CTAs use `https://wa.me/237688179712` with pre-filled messages (pre-order dialog, sourcing, final CTA).
- Architecture prepared for future Supabase catalogue, product-management dashboard, and order management.
- Quality bar: if it resembles a generic electronics template, rethink composition; refine execution without sacrificing uniqueness.

## Open questions & assumptions

- Official TSI logo file still needs to be supplied to replace the recreated SVG stamp.
- Social links are configurable placeholders; real URLs pending.
- Currency, actual pricing model, and product data source (currently illustrative samples with "Sur devis") to be defined at Supabase integration.
- Exact deposit/payment terms agreed individually per customer; copy stays generic on amounts.
- Delivery scope outside Yaoundé to be clarified (FAQ answered generically).
- Authentication requirements: none yet; any future credentials must go in secure storage, never in memory.