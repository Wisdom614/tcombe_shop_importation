'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { SectionHeader } from '@/components/ui/section-header';
import { Reveal } from '@/components/ui/reveal';
import { useLanguage } from '@/lib/i18n/language-provider';
import { formatFcfa, waLink } from '@/lib/site';
import type { Product } from '@/lib/i18n/types';

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tsi-green';

function Tag({ kind }: { kind: NonNullable<Product['tag']> }) {
  const { t } = useLanguage();
  if (kind === 'new')
    return (
      <span className="bg-tsi-gold text-charcoal font-tech text-[9px] tracking-label uppercase px-2.5 py-1 font-bold">
        {t.products.newTag}
      </span>
    );
  return (
    <span className="bg-tsi-red text-white font-tech text-[9px] tracking-label uppercase px-2.5 py-1 font-bold">
      {t.products.hotTag}
    </span>
  );
}

function ProductCard({
  product,
  onOpen,
  delay,
}: {
  product: Product;
  onOpen: (p: Product) => void;
  delay: number;
}) {
  const { t } = useLanguage();
  const isPreorder = product.status === 'preorder';
  const msg = `Bonjour TSI, je souhaite ${isPreorder ? 'précommander' : 'commander'} : ${product.brand} ${product.model}. Pouvez-vous me confirmer le prix et la disponibilité ?`;

  return (
    <Reveal delay={delay}>
      <article className="group relative flex h-full flex-col border-2 border-charcoal bg-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[8px_8px_0_0_#16834A]">
        <div className="relative w-full overflow-hidden bg-paper-dim">
          <button
            type="button"
            onClick={() => onOpen(product)}
            aria-label={`${t.products.view} — ${product.brand} ${product.model}`}
            className={`block w-full cursor-pointer ${focusRing}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image}
              alt={product.alt[t.locale]}
              loading="lazy"
              className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
            />
          </button>
          <div className="pointer-events-none absolute left-3 top-3 flex gap-2">
            <Tag kind={product.tag === 'new' ? 'new' : 'hot'} />
          </div>
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 border-2 border-charcoal bg-paper px-2.5 py-1 font-tech text-[9px] font-bold tracking-label uppercase text-charcoal shadow-[3px_3px_0_0_#171717] transition-transform duration-200 group-hover:-translate-y-0.5">
            {t.products.view}
            <ArrowRight className="h-3 w-3" />
          </span>
        </div>

        <div className="flex flex-1 flex-col border-t-2 border-charcoal p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-tech text-[10px] tracking-label uppercase text-tsi-green font-bold">
                {product.brand}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold leading-snug text-charcoal">
                {product.model}
              </h3>
            </div>
            <span className={`shrink-0 border px-2 py-1 font-tech text-[9px] tracking-label uppercase ${isPreorder ? 'border-tsi-gold text-charcoal' : 'border-tsi-green text-tsi-green-deep'}`}>
              {isPreorder ? t.products.preorder : t.products.available}
            </span>
          </div>

          <div className="mt-4 flex items-end justify-between border-t border-charcoal/10 pt-3">
            <span className="font-tech text-[9px] tracking-label uppercase text-charcoal-muted">
              {t.products.priceLabel}
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-charcoal">
              {formatFcfa(product.price)}
            </span>
          </div>

          <a
            href={waLink(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-tsi-green px-5 py-3 text-sm font-bold text-white shadow-[4px_4px_0_0_#171717] transition-all duration-200 hover:bg-tsi-green-deep hover:shadow-[2px_2px_0_0_#171717] hover:translate-x-[2px] hover:translate-y-[2px] active:scale-[0.98] ${focusRing}`}
          >
            <MessageCircle className="h-4 w-4" />
            {isPreorder ? t.products.ctaPreorder : t.products.ctaOrder}
          </a>
          <button
            type="button"
            onClick={() => onOpen(product)}
            className={`mt-2 text-xs font-semibold text-charcoal-muted underline decoration-charcoal/30 underline-offset-4 transition-colors hover:text-tsi-green hover:decoration-tsi-green ${focusRing} rounded-sm`}
          >
            {t.products.view}
          </button>
        </div>
      </article>
    </Reveal>
  );
}

function ProductDialog({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;
  const isPreorder = product.status === 'preorder';
  const statusLabel = isPreorder ? t.productDialog.preorder : t.productDialog.available;
  const msg = `Bonjour TSI, je souhaite ${isPreorder ? 'précommander' : 'commander'} : ${product.brand} ${product.model}. Pouvez-vous me confirmer le prix et la disponibilité ?`;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-charcoal/70 backdrop-blur-sm p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${statusLabel} — ${product.brand} ${product.model}`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full sm:max-w-lg overflow-y-auto border-2 border-charcoal bg-paper shadow-[10px_10px_0_0_#171717]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.productDialog.close}
          className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-paper border-2 border-charcoal text-charcoal transition-colors hover:bg-charcoal hover:text-paper ${focusRing}`}
        >
          <X className="h-4 w-4" />
        </button>
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.alt[t.locale]}
            className="aspect-[16/9] w-full border-b-2 border-charcoal object-cover"
          />
          <div className="absolute left-4 top-4 flex gap-2">
            <Tag kind={product.tag === 'new' ? 'new' : 'hot'} />
            <span className="border border-paper/60 bg-charcoal/50 px-2.5 py-1 font-tech text-[9px] font-bold tracking-label uppercase text-paper backdrop-blur-sm">
              {statusLabel}
            </span>
          </div>
        </div>

        <div className="p-6">
          <p className="font-tech text-[10px] tracking-label uppercase text-tsi-green font-bold">
            {product.brand}
          </p>
          <h3 className="mt-1 font-display text-2xl font-extrabold text-charcoal">
            {product.model}
          </h3>

          <div className="mt-4 flex items-center justify-between border-y-2 border-charcoal py-3">
            <span className="font-tech text-[10px] tracking-label uppercase text-charcoal-muted">
              {t.products.priceLabel}
            </span>
            <span className="font-display text-lg font-extrabold text-charcoal">
              {formatFcfa(product.price)}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
            {isPreorder ? t.productDialog.preorderLead : t.productDialog.availableLead}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-charcoal-muted/80 border-l-2 border-tsi-gold pl-3">
            {isPreorder ? t.productDialog.preorderNote : t.productDialog.availableNote}
          </p>

          <a
            href={waLink(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-tsi-green px-6 py-4 text-sm font-bold text-white shadow-[5px_5px_0_0_#171717] transition-all duration-200 hover:bg-tsi-green-deep hover:shadow-[2px_2px_0_0_#171717] hover:translate-x-[3px] hover:translate-y-[3px] active:scale-[0.98] ${focusRing}`}
          >
            <MessageCircle className="h-4 w-4" />
            {isPreorder ? t.products.ctaPreorder : t.products.ctaOrder}
          </a>
        </div>
      </div>
    </div>
  );
}

export function FeaturedProducts() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <section className="relative bg-charcoal py-20 md:py-28 overflow-hidden">
      <span
        aria-hidden
        className="pointer-events-none select-none absolute bottom-0 right-0 font-display text-[22vw] md:text-[14vw] leading-none font-extrabold text-outline-paper opacity-[0.06]"
      >
        SHOP
      </span>
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeader
            index={t.products.index}
            title={t.products.title}
            lead={t.products.lead}
            tone="light"
          />
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.products.items.map((p, i) => (
            <ProductCard key={p.id} product={p} onOpen={setSelected} delay={(i % 3) * 80} />
          ))}
        </div>
      </div>
      <ProductDialog product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
