'use client';

import { ArrowDownRight, Package } from 'lucide-react';
import { TsiStamp } from '@/components/brand/tsi-logo';
import { RouteMap, SquiggleArrow } from '@/components/brand/route-map';
import { Reveal } from '@/components/ui/reveal';
import { useLanguage } from '@/lib/i18n/language-provider';

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tsi-green';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="accueil" className="relative overflow-hidden pt-20 md:pt-24 pb-8 md:pb-12">
      {/* faint oversized background typography */}
      <span
        aria-hidden
        className="pointer-events-none select-none absolute -top-6 -left-4 font-display text-[24vw] md:text-[17vw] leading-none font-extrabold text-outline opacity-[0.05] tracking-tightest"
      >
        TSI
      </span>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* copy — asymmetric left column */}
          <div className="lg:col-span-5 relative z-10">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 bg-paper px-4 py-1.5 font-tech text-[10px] md:text-[11px] tracking-label uppercase text-charcoal/80">
                <span className="h-2 w-2 rounded-full bg-tsi-green animate-pulse" aria-hidden />
                {t.hero.kicker}
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="mt-5 max-w-[17ch] font-display text-4xl leading-[1.04] tracking-tightest font-extrabold text-charcoal sm:text-5xl lg:text-[3.05rem] xl:text-[3.55rem]">
                <span className="block">{t.hero.titleTop}</span>
                <span className="block text-tsi-green underline decoration-tsi-gold decoration-4 underline-offset-8">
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
                  className={`group inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-paper transition-all duration-200 hover:bg-tsi-green hover:shadow-lg active:scale-95 ${focusRing}`}
                >
                  {t.hero.ctaPrimary}
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
                <a
                  href="#demander-produit"
                  className={`inline-flex items-center gap-2 rounded-full border-2 border-charcoal px-7 py-3 text-sm font-semibold text-charcoal transition-all duration-200 hover:bg-charcoal hover:text-paper active:scale-95 ${focusRing}`}
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>
            </Reveal>
            <Reveal delay={300}>
              <p className="mt-10 hidden lg:flex items-center gap-3 font-tech text-[11px] tracking-label uppercase text-charcoal-muted">
                <span className="h-px w-10 bg-tsi-green" aria-hidden />
                {t.hero.routeFrom}
                <span className="text-tsi-green font-bold" aria-hidden>
                  →
                </span>
                {t.hero.routeTo}
              </p>
            </Reveal>
          </div>

          {/* composition — China → Cameroon route map & pivoting stamp */}
          <div className="lg:col-span-7 relative">
            <Reveal delay={140} className="relative">
              <div className="relative pt-10 sm:pt-14 lg:pl-8 lg:pr-4">
                <div className="relative mx-auto lg:ml-auto lg:mr-0 w-full max-w-[580px] rotate-[1deg] bg-paper border-2 border-charcoal shadow-[10px_10px_0_0_#16834A]">
                  {/* pivoting circular ring stamp */}
                  <div className="absolute -top-12 -right-1 sm:-top-16 sm:-right-6 z-20 rounded-full bg-paper border-2 border-charcoal p-1 shadow-[4px_4px_0_0_#D5AA42]">
                    <TsiStamp
                      text={t.hero.stamp}
                      size={112}
                      className="h-[92px] w-[92px] sm:h-[116px] sm:w-[116px]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b-2 border-charcoal px-4 py-2.5 pr-24 sm:pr-28">
                    <span className="font-tech text-[10px] font-semibold tracking-label uppercase text-charcoal/80">
                      {t.hero.planeLabel}
                    </span>
                    <span className="font-tech text-[10px] tracking-label uppercase text-tsi-red font-bold">
                      {t.hero.inFlight}
                    </span>
                  </div>
                  <RouteMap ariaLabel={t.hero.routeAria} className="w-full h-auto" />
                  <div className="flex items-center justify-between gap-3 border-t-2 border-charcoal px-4 py-2.5">
                    <span className="font-tech text-[10px] font-medium tracking-label uppercase text-charcoal/80">
                      {t.hero.note}
                    </span>
                    <Package className="h-4 w-4 shrink-0 text-charcoal/70" aria-hidden />
                  </div>
                </div>

                <SquiggleArrow className="pointer-events-none absolute bottom-8 -left-4 hidden xl:block" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
