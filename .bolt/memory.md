# Project memory

## Product intent & audience

- TSI (Tchombé Shop · Import): e-commerce/import business connecting China and Cameroon; customers pre-order electronics from China, pay an agreed deposit, receive delivery in Cameroon (Yaoundé focus).
- French-first audience with functional EN switcher; mobile-first users are a primary target.
- Business flows: browse catalogue → product detail/pre-order → WhatsApp handoff; sourcing requests for products not in catalogue.

## Brand personality & voice

- Editorial, premium, international-import identity; intentional brand graphics, not decoration.
- Natural, consistent French copy; honest claims only — no invented numbers, guarantees, or real prices (prices shown as "Sur devis"/placeholders).

## Visual design & UX direction

- Palette: charcoal #171717 (typography), off-white #F7F6F2 (canvas), import green #16834A (actions), warm gold #D5AA42 and red #D63B35 as restrained accents tied to the circular TSI logo.
- Logo: no file was uploaded, so a crafted inline SVG circular stamp was recreated ("Tchombé Shop · Import" ring, green TSI monogram, red/gold marks). Must not be replaced with generated alternatives.
- Typography system: bold editorial display type for headings, readable contemporary sans-serif for body, small uppercase technical labels for annotations/nav.
- Signature "Import Route" visual language: dotted animated route lines (Guangzhou→Yaoundé), hand-drawn plane/package/search illustrations, rotating circular stamps, numbered markers (01–04), outlined circles, squiggle arrows, shipping-label motifs, floating labels, hard offset shadows, intentional asymmetry. Dark charcoal sections alternate with off-white; a green sourcing callout stands out.
- Hero: asymmetric collage (tilted framed photo + route-map card), never a generic centered/split layout. Featured products: dark grid with giant outlined background type. Categories: varied but consistent compositions, not identical cards.
- Interactions: restrained hover states, subtle scroll reveals (respecting reduced-motion), animated route lines, image hover treatments; avoid parallax overload.
- Responsive: mobile is first-class — recomposed (not shrunken) hero, full-screen mobile nav, tap-friendly buttons, WhatsApp always reachable, no horizontal overflow.

## Decisions, constraints & rationale

- Stack per `.bolt/prompt` rules: Next.js App Router, TypeScript, Tailwind, shadcn/ui, Lucide icons, JSX; no extra UI/icon packages. shadcn base components kept but token mappings restored alongside brand palette.
- Full FR/EN i18n via dictionary objects + language provider; FR is default; switcher in nav and footer.
- All WhatsApp CTAs use `https://wa.me/237688179712` with pre-filled messages (pre-order dialog, sourcing, final CTA).
- Architecture prepared for future Supabase catalogue, product-management dashboard, and order management — content kept localized and maintainable; components reusable.
- Quality bar: if it resembles a generic electronics template, rethink composition; quality-control checklist applied (instant China→Cameroon clarity, integrated illustrations, typographic character, meaningful CTAs).

## Open questions & assumptions

- Official TSI logo file still needs to be supplied to replace the recreated SVG stamp.
- Social links are configurable placeholders; real URLs pending.
- Currency, actual pricing model, and product data source (currently illustrative samples with "Sur devis") to be defined when Supabase integration happens.
- Exact deposit/payment terms are agreed individually per customer; site copy stays generic on amounts.
- Delivery scope outside Yaoundé to be clarified ("Livrez-vous hors de Yaoundé ?" FAQ answered generically).
- Authentication requirements: none yet; any future credentials must go in secure storage, never in memory.