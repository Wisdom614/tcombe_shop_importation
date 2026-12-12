'use client';

import { useState } from 'react';
import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { SectionHeader } from '@/components/ui/section-header';
import { Reveal } from '@/components/ui/reveal';
import { useLanguage } from '@/lib/i18n/language-provider';
import { waLink } from '@/lib/site';
import type { Product } from '@/lib/i18n/types';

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
  return (
    <Reveal delay={delay}>
      <article className="group flex h-full flex-col border-2 border-charcoal bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#16834A]">
        <button
          type="button"
          onClick={() => onOpen(product)}
          className="relative block w-full overflow-hidden bg-paper-dim text-left"
          aria-label={`${t.products.view} — ${product.brand} ${product.model}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.alt[t.locale]}
            loading="lazy"
            className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
          <div className="absolute left-3 top-3 flex gap-2">
            <Tag kind={product.tag === 'new' ? 'new' : 'hot'} />
          </div>
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-charcoal/85 text-paper font-tech text-[9px] tracking-label uppercase px-2.5 py-1 opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            {t.products.view}
            <ArrowRight className="h-3 w-3" />
          </span>
        </button>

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
            <span className="shrink-0 border border-charcoal/25 px-2 py-1 font-tech text-[9px] tracking-label uppercase text-charcoal/70">
              {t.products.preorder}
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-charcoal/10 pt-3">
            <span className="font-tech text-sm font-bold tracking-wide text-charcoal">
              {product.onQuote ? t.products.onQuote : product.price}
            </span>
            <button
              type="button"
              onClick={() => onOpen(product)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-tsi-green transition-colors hover:text-tsi-green-deep"
            >
              {t.products.view}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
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
  if (!product) return null;
  const msg = `Bonjour TSI, je souhaite précommander : ${product.brand} ${product.model}. Pouvez-vous m'envoyer un devis ?`;
  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-charcoal/70 backdrop-blur-sm p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.model}
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-lg border-2 border-charcoal bg-paper shadow-[10px_10px_0_0_#171717]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.productDialog.close}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-paper border-2 border-charcoal text-charcoal transition-colors hover:bg-charcoal hover:text-paper"
        >
          <X className="h-4 w-4" />
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.alt[t.locale]}
          className="aspect-[16/9] w-full border-b-2 border-charcoal object-cover"
        />
        <div className="p-6">
          <p className="font-tech text-[10px] tracking-label uppercase text-tsi-green font-bold">
            {product.brand}
          </p>
          <h3 className="mt-1 font-display text-2xl font-extrabold text-charcoal">
            {product.model}
          </h3>
          <p className="mt-2 font-tech text-sm font-bold text-charcoal">
            {product.onQuote ? t.productDialog.pricePlaceholder : product.price}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">{t.productDialog.lead}</p>
          <p className="mt-2 text-xs leading-relaxed text-charcoal-muted/80 border-l-2 border-tsi-gold pl-3">
            {t.productDialog.note}
          </p>
          <a
            href={waLink(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-tsi-green px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-tsi-green-deep active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            {t.productDialog.preorder} — WhatsApp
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
