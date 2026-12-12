'use client';

import { ArrowDownRight, MessageCircle, Package } from 'lucide-react';
import { TsiStamp } from '@/components/brand/tsi-logo';
import { RouteMap, SquiggleArrow } from '@/components/brand/route-map';
import { Reveal } from '@/components/ui/reveal';
import { useLanguage } from '@/lib/i18n/language-provider';
import { waLink } from '@/lib/site';

const HERO_IMAGE =
  'https://images.pexels.com/photos/14168781/pexels-photo-14168781.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="accueil" className="relative overflow-hidden pt-24 md:pt-32 pb-10 md:pb-16">
      {/* faint oversized background typography */}
      <span
        aria-hidden
        className="pointer-events-none select-none absolute -top-6 -left-4 font-display text-[24vw] md:text-[17vw] leading-none font-extrabold text-outline opacity-[0.05] tracking-tightest"
      >
        TSI
      </span>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* copy — asymmetric left column */}
          <div className="lg:col-span-5 relative z-10">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 bg-paper px-4 py-1.5 font-tech text-[10px] md:text-[11px] tracking-label uppercase text-charcoal/80">
                <span className="h-2 w-2 rounded-full bg-tsi-green animate-pulse" aria-hidden />
                {t.hero.kicker}
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.4rem] xl:text-6xl leading-[1.02] tracking-tightest font-extrabold text-charcoal">
                {t.hero.titleTop}{' '}
                <span className="text-tsi-green underline decoration-tsi-gold decoration-4 underline-offset-8">
                  {t.hero.titleBottom}
                </span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-md text-base md:text-lg leading-relaxed text-charcoal-muted">
                {t.hero.lead}
              </p>
            </Reveal>
            <Reveal delay={230}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#boutique"
                  className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-paper transition-all duration-200 hover:bg-tsi-green hover:shadow-lg active:scale-95"
                >
                  {t.hero.ctaPrimary}
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
                <a
                  href="#demander-produit"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal px-7 py-3 text-sm font-semibold text-charcoal transition-all duration-200 hover:bg-charcoal hover:text-paper active:scale-95"
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>
            </Reveal>
          </div>

          {/* composition — right column collage */}
          <div className="lg:col-span-7 relative">
            <Reveal delay={140} className="relative">
              <div className="relative lg:pl-10">
                {/* main product photo with rotated stamp frame */}
                <div className="relative w-[86%] sm:w-[78%] lg:w-[74%] rotate-[-1.5deg]">
                  <div className="overflow-hidden border-2 border-charcoal bg-charcoal shadow-[10px_10px_0_0_#171717]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={HERO_IMAGE}
                      alt={t.categories.items[0].alt[t.locale]}
                      className="aspect-[4/3.4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      loading="eager"
                    />
                  </div>
                  {/* hand-drawn shipping label */}
                  <div className="absolute -bottom-5 -left-6 rotate-[-3deg] bg-paper border-2 border-charcoal px-4 py-2 shadow-[5px_5px_0_0_#171717]">
                    <p className="font-tech text-[9px] tracking-label uppercase text-charcoal-muted">Expédié vers / Shipped to</p>
                    <p className="font-display text-sm font-bold text-charcoal">Yaoundé, Cameroun</p>
                  </div>
                  {/* gold seal */}
                  <div className="absolute -top-6 -right-3 md:-right-6">
                    <TsiStamp text={t.hero.stamp} size={110} />
                  </div>
                </div>

                {/* route map card overlapping bottom right */}
                <div className="relative -mt-10 sm:-mt-14 ml-auto w-[88%] sm:w-[76%] lg:w-[64%] rotate-[1.6deg] bg-paper border-2 border-charcoal shadow-[8px_8px_0_0_#16834A]">
                  <div className="flex items-center justify-between border-b-2 border-charcoal px-4 py-2">
                    <span className="font-tech text-[9px] md:text-[10px] tracking-label uppercase text-charcoal-muted">
                      {t.hero.planeLabel}
                    </span>
                    <span className="font-tech text-[9px] tracking-label uppercase text-tsi-red font-bold">EN VOL</span>
                  </div>
                  <RouteMap className="w-full h-auto" />
                  <div className="flex items-center justify-between border-t-2 border-charcoal px-4 py-2">
                    <span className="font-tech text-[9px] tracking-label uppercase text-charcoal-muted">{t.hero.note}</span>
                    <Package className="h-4 w-4 text-charcoal/70" />
                  </div>
                </div>

                {/* floating WhatsApp quick action */}
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-2 right-0 sm:right-2 lg:right-0 inline-flex items-center gap-2 rounded-full bg-tsi-gold px-4 py-2.5 text-xs font-bold text-charcoal border-2 border-charcoal shadow-[4px_4px_0_0_#171717] transition-transform duration-200 hover:-translate-y-1 active:scale-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>

                <SquiggleArrow className="absolute -left-2 bottom-24 hidden lg:block" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
