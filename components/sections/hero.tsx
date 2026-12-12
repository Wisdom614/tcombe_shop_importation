'use client';

import { ArrowDownRight, Package } from 'lucide-react';
import { TsiStamp } from '@/components/brand/tsi-logo';
import { RouteMap, SquiggleArrow } from '@/components/brand/route-map';
import { Reveal } from '@/components/ui/reveal';
import { useLanguage } from '@/lib/i18n/language-provider';

const HERO_IMAGE_MAIN =
  'https://images.pexels.com/photos/14168781/pexels-photo-14168781.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2';
const HERO_IMAGE_SECONDARY =
  'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2';

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tsi-green';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="accueil" className="relative overflow-hidden pt-24 md:pt-32 pb-12 md:pb-20">
      {/* faint oversized background typography */}
      <span
        aria-hidden
        className="pointer-events-none select-none absolute -top-6 -left-4 font-display text-[24vw] md:text-[17vw] leading-none font-extrabold text-outline opacity-[0.05] tracking-tightest"
      >
        TSI
      </span>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* copy — asymmetric left column */}
          <div className="lg:col-span-5 relative z-10">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 bg-paper px-4 py-1.5 font-tech text-[10px] md:text-[11px] tracking-label uppercase text-charcoal/80">
                <span className="h-2 w-2 rounded-full bg-tsi-green animate-pulse" aria-hidden />
                {t.hero.kicker}
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.3rem] xl:text-[3.9rem] leading-[1.04] tracking-tightest font-extrabold text-charcoal max-w-[16ch]">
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

          {/* composition — right column collage */}
          <div className="lg:col-span-7 relative">
            <Reveal delay={140} className="relative">
              <div className="relative lg:pl-10 lg:pr-2">
                {/* main product photo */}
                <figure className="relative w-full lg:w-[68%] rotate-[-1.2deg]">
                  <div className="border-2 border-charcoal bg-paper shadow-[10px_10px_0_0_#171717]">
                    <figcaption className="border-b-2 border-charcoal bg-paper px-3.5 py-2.5 pr-20 sm:pr-24 text-[11px] sm:text-xs font-semibold leading-snug text-charcoal">
                      {t.hero.mediaMainAlt}
                    </figcaption>
                    <div className="group overflow-hidden bg-charcoal">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={HERO_IMAGE_MAIN}
                        alt={t.hero.mediaMainAlt}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        loading="eager"
                      />
                    </div>
                  </div>

                  {/* hand-drawn shipping label */}
                  <div className="absolute -bottom-6 left-2 sm:-left-5 z-30 rotate-[-2.5deg] bg-paper border-2 border-charcoal px-4 py-2.5 shadow-[5px_5px_0_0_#171717]">
                    <p className="font-tech text-[10px] font-bold tracking-label uppercase text-tsi-green">
                      {t.hero.shippedLabel}
                    </p>
                    <p className="font-display text-sm sm:text-[15px] font-extrabold text-charcoal">
                      {t.hero.destination}
                    </p>
                  </div>

                  {/* gold seal */}
                  <div className="absolute -top-8 -right-1 sm:-top-9 sm:-right-8 z-30 rounded-full bg-paper border-2 border-charcoal p-1 shadow-[4px_4px_0_0_#D5AA42]">
                    <TsiStamp
                      text={t.hero.stamp}
                      size={112}
                      className="h-[96px] w-[96px] sm:h-[116px] sm:w-[116px]"
                    />
                  </div>
                </figure>

                {/* secondary photo: other electronics ranges */}
                <figure className="relative mt-12 ml-auto w-[92%] sm:w-[72%] lg:absolute lg:top-[112px] lg:right-0 lg:mt-0 lg:w-[44%] z-20 rotate-[1.8deg]">
                  <div className="border-2 border-charcoal bg-paper shadow-[6px_6px_0_0_#D5AA42]">
                    <div className="border-b-2 border-charcoal bg-tsi-gold px-3 py-1.5 font-tech text-[10px] font-bold tracking-label uppercase text-charcoal">
                      {t.hero.mediaSecondaryTag}
                    </div>
                    <div className="group overflow-hidden bg-charcoal">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={HERO_IMAGE_SECONDARY}
                        alt={t.hero.mediaSecondaryAlt}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="border-t-2 border-charcoal bg-paper px-3 py-2 text-[11px] font-semibold leading-snug text-charcoal">
                      {t.hero.mediaSecondaryAlt}
                    </figcaption>
                  </div>
                </figure>

                {/* route map card overlapping bottom right */}
                <div className="relative mt-8 lg:mt-14 ml-auto w-full sm:w-[88%] lg:w-[72%] rotate-[1.2deg] z-10 bg-paper border-2 border-charcoal shadow-[8px_8px_0_0_#16834A]">
                  <div className="flex items-center justify-between border-b-2 border-charcoal px-4 py-2">
                    <span className="font-tech text-[10px] font-semibold tracking-label uppercase text-charcoal/80">
                      {t.hero.planeLabel}
                    </span>
                    <span className="font-tech text-[10px] tracking-label uppercase text-tsi-red font-bold">
                      {t.hero.inFlight}
                    </span>
                  </div>
                  <RouteMap ariaLabel={t.hero.routeAria} className="w-full h-auto" />
                  <div className="flex items-center justify-between gap-3 border-t-2 border-charcoal px-4 py-2">
                    <span className="font-tech text-[10px] font-medium tracking-label uppercase text-charcoal/80">
                      {t.hero.note}
                    </span>
                    <Package className="h-4 w-4 shrink-0 text-charcoal/70" aria-hidden />
                  </div>
                </div>

                <SquiggleArrow className="pointer-events-none absolute bottom-20 -left-3 hidden xl:block" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
