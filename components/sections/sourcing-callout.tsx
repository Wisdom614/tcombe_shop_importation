'use client';

import { Search, MessageCircle } from 'lucide-react';
import { PackageSketch, SquiggleArrow } from '@/components/brand/route-map';
import { Reveal } from '@/components/ui/reveal';
import { useLanguage } from '@/lib/i18n/language-provider';
import { waLink } from '@/lib/site';

export function SourcingCallout() {
  const { t } = useLanguage();
  const msg =
    "Bonjour TSI, je cherche un produit que je ne trouve pas dans votre boutique. Voici ce que je recherche :";

  return (
    <section id="demander-produit" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden border-2 border-charcoal bg-tsi-green text-paper shadow-[10px_10px_0_0_#171717]">
            {/* giant faint circle decoration */}
            <span
              aria-hidden
              className="absolute -right-24 -top-24 h-96 w-96 rounded-full border-[26px] border-paper/10"
            />
            <span
              aria-hidden
              className="absolute -bottom-16 left-1/3 h-64 w-64 rounded-full border-[18px] border-tsi-gold/25"
            />

            <div className="relative grid items-center gap-10 p-8 md:p-14 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-tech text-[11px] tracking-label uppercase text-tsi-gold font-bold">
                  {t.sourcing.kicker}
                </p>
                <h2 className="mt-4 font-display text-3xl md:text-5xl leading-[1.06] tracking-tightest font-extrabold">
                  {t.sourcing.title}
                </h2>
                <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-paper/85">
                  {t.sourcing.lead}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href={waLink(msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3.5 text-sm font-bold text-charcoal transition-all duration-200 hover:bg-tsi-gold hover:shadow-lg active:scale-95"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t.sourcing.cta}
                  </a>
                  <span className="inline-flex items-center gap-2 font-tech text-[11px] tracking-label uppercase text-paper/75">
                    <Search className="h-3.5 w-3.5" />
                    {t.sourcing.hint}
                  </span>
                </div>
              </div>

              {/* illustration column */}
              <div className="relative lg:col-span-5 hidden sm:block">
                <div className="relative mx-auto flex h-64 w-64 items-center justify-center md:h-72 md:w-72">
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-paper/40" />
                  <div className="absolute inset-6 rounded-full bg-paper/10" />
                  <div className="relative flex flex-col items-center gap-3">
                    <PackageSketch size={92} className="[&_rect]:stroke-paper [&_path]:stroke-paper [&_circle]:stroke-tsi-gold" />
                    <SquiggleArrow className="rotate-[160deg]" />
                    <span className="rounded-full border border-paper/50 px-4 py-1 font-tech text-[10px] tracking-label uppercase text-paper">
                      {t.sourcing.stamps[1]}
                    </span>
                  </div>
                  <span className="absolute -top-2 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-tsi-gold text-charcoal shadow-[4px_4px_0_0_#171717]">
                    <Search className="h-6 w-6" strokeWidth={2.2} />
                  </span>
                </div>
                <p className="mt-4 text-center font-tech text-[10px] tracking-label uppercase text-paper/60">
                  {t.sourcing.stamps[0]}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
