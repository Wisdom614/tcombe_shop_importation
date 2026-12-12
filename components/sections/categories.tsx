'use client';

import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/section-header';
import { Reveal } from '@/components/ui/reveal';
import { useLanguage } from '@/lib/i18n/language-provider';
import type { Category } from '@/lib/i18n/types';

function CategoryTile({
  cat,
  variant,
}: {
  cat: Category;
  variant: 'tall' | 'wide' | 'compact';
}) {
  const { t } = useLanguage();
  const name = cat.name[t.locale];
  const desc = cat.description[t.locale];
  const alt = cat.alt[t.locale];

  const heights: Record<typeof variant, string> = {
    tall: 'aspect-[4/5]',
    wide: 'aspect-[16/10]',
    compact: 'aspect-[4/3]',
  };

  return (
    <a
      href={cat.href}
      className={`group relative block overflow-hidden border-2 border-charcoal bg-charcoal ${
        variant === 'tall' ? 'shadow-[7px_7px_0_0_#16834A]' : 'shadow-[7px_7px_0_0_#171717]'
      } transition-transform duration-300 hover:-translate-y-1`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={cat.image}
        alt={alt}
        loading="lazy"
        className={`w-full object-cover ${heights[variant]} transition-transform duration-700 group-hover:scale-[1.05]`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-xl md:text-2xl font-bold text-paper leading-tight">
            {name}
          </h3>
          <p className="mt-1 max-w-[26ch] text-xs md:text-sm text-paper/75">{desc}</p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tsi-gold text-charcoal transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <span className="absolute left-4 top-4 border border-paper/50 bg-charcoal/40 px-2 py-0.5 font-tech text-[9px] tracking-label uppercase text-paper backdrop-blur-sm">
        {cat.id}
      </span>
    </a>
  );
}

export function Categories() {
  const { t } = useLanguage();
  const [smartphones, ordinateurs, accessoires, electronique] = t.categories.items;

  return (
    <section id="boutique" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeader index={t.categories.index} title={t.categories.title} />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5" delay={60}>
            <CategoryTile cat={smartphones} variant="tall" />
          </Reveal>
          <div className="lg:col-span-7 grid gap-6">
            <Reveal delay={120}>
              <CategoryTile cat={ordinateurs} variant="wide" />
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2">
              <Reveal delay={180}>
                <CategoryTile cat={accessoires} variant="compact" />
              </Reveal>
              <Reveal delay={240}>
                <CategoryTile cat={electronique} variant="compact" />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
