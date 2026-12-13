'use client';

import { MessageCircle, ArrowUp, ArrowUpRight, MapPin, Plane } from 'lucide-react';
import { TsiLogo } from '@/components/brand/tsi-logo';
import { LanguageSwitcher } from '@/components/ui/language-switcher';
import { RouteMap, SquiggleArrow } from '@/components/brand/route-map';
import { Reveal } from '@/components/ui/reveal';
import { useLanguage } from '@/lib/i18n/language-provider';
import { site, waLink } from '@/lib/site';

export function FinalCta() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden bg-charcoal py-20 md:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.14]">
        <RouteMap className="h-full w-full object-cover" />
      </div>
      <div className="relative mx-auto max-w-4xl px-5 md:px-8 text-center">
        <Reveal>
          <SquiggleArrow className="mx-auto mb-6 rotate-[175deg]" />
          <h2 className="font-display text-4xl md:text-6xl leading-[1.02] tracking-tightest font-extrabold text-paper">
            {t.finalCta.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base md:text-lg text-paper/70">
            {t.finalCta.lead}
          </p>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-tsi-green px-9 py-4 text-base font-bold text-white shadow-[6px_6px_0_0_#D5AA42] transition-all duration-200 hover:bg-tsi-green-deep hover:shadow-[3px_3px_0_0_#D5AA42] active:scale-95"
          >
            <MessageCircle className="h-5 w-5" />
            {t.finalCta.button}
          </a>
          <p className="mt-6 font-tech text-xs tracking-label uppercase text-paper/50">
            {site.whatsappDisplay}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="relative overflow-hidden border-t-2 border-charcoal bg-paper">
      <span
        aria-hidden
        className="pointer-events-none select-none absolute -bottom-8 -right-4 font-display text-[22vw] md:text-[13vw] leading-none font-extrabold text-outline opacity-[0.04] tracking-tightest"
      >
        TSI
      </span>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 py-12 md:py-16">
        <div className="border-2 border-charcoal bg-paper shadow-[8px_8px_0_0_#171717]">
          {/* top manifest bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-charcoal bg-paper-dim/70 px-5 py-3">
            <div className="inline-flex items-center gap-2 font-tech text-[10px] font-bold tracking-label uppercase text-charcoal">
              <span className="h-2 w-2 rounded-full bg-tsi-green" aria-hidden />
              <span>{t.hero.routeFrom}</span>
              <Plane className="h-3.5 w-3.5 text-tsi-green" aria-hidden />
              <span>{t.hero.routeTo}</span>
            </div>
            <p className="hidden lg:block font-tech text-[10px] tracking-label uppercase text-charcoal-muted">
              {t.hero.note}
            </p>
            <a
              href="#accueil"
              className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/25 bg-paper px-3 py-1 font-tech text-[10px] font-bold tracking-label uppercase text-charcoal transition-all duration-200 hover:border-charcoal hover:bg-charcoal hover:text-paper"
            >
              <ArrowUp className="h-3 w-3" />
              {t.footer.backToTop}
            </a>
          </div>

          {/* 4-cell manifest grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12">
            {/* brand */}
            <div className="lg:col-span-4 p-6 md:p-7 flex flex-col justify-between gap-6 border-b-2 border-charcoal lg:border-b-0 md:border-r-2">
              <div>
                <a href="#accueil" className="inline-flex items-center gap-3.5">
                  <TsiLogo size={48} className="shrink-0" />
                  <span className="flex flex-col">
                    <span className="font-display text-xl font-extrabold tracking-tight text-charcoal">
                      Tchombé <span className="text-tsi-green">Shop</span> Import
                    </span>
                    <span className="mt-0.5 inline-flex items-center gap-1 font-tech text-[10px] tracking-label uppercase text-charcoal-muted">
                      <MapPin className="h-3 w-3 text-tsi-green" aria-hidden />
                      {t.footer.location}
                    </span>
                  </span>
                </a>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-charcoal-muted">
                  {t.footer.tagline}
                </p>
              </div>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full border-2 border-charcoal bg-tsi-green px-4 py-2 text-xs font-bold text-white shadow-[3px_3px_0_0_#D5AA42] transition-all duration-200 hover:bg-tsi-green-deep hover:shadow-[1px_1px_0_0_#D5AA42] active:scale-95"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                {site.whatsappDisplay}
              </a>
            </div>

            {/* navigation */}
            <nav
              className="lg:col-span-3 p-6 md:p-7 border-b-2 border-charcoal lg:border-b-0 lg:border-r-2"
              aria-label={t.footer.navTitle}
            >
              <h3 className="font-tech text-[11px] tracking-label uppercase text-tsi-green font-bold">
                {t.footer.navTitle}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {t.nav.items.map((item, i) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="group inline-flex items-baseline gap-2.5 text-sm text-charcoal/85 transition-colors hover:text-tsi-green"
                    >
                      <span className="font-tech text-[10px] font-bold text-tsi-red/80 group-hover:text-tsi-green">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* contact & socials */}
            <div className="lg:col-span-3 p-6 md:p-7 border-b-2 border-charcoal md:border-b-0 md:border-r-2">
              <h3 className="font-tech text-[11px] tracking-label uppercase text-tsi-green font-bold">
                {t.footer.contactTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-charcoal/85">
                <li>
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap font-semibold text-charcoal transition-colors hover:text-tsi-green"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-tsi-green" aria-hidden />
                    {site.whatsappDisplay}
                  </a>
                </li>
                {t.footer.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 transition-colors hover:text-tsi-green"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-charcoal/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-tsi-green"
                        aria-hidden
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* language */}
            <div className="lg:col-span-2 p-6 md:p-7 flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-tech text-[11px] tracking-label uppercase text-tsi-green font-bold">
                  {t.footer.langTitle}
                </h3>
                <div className="mt-4">
                  <LanguageSwitcher />
                </div>
              </div>
              <p className="font-tech text-[9px] tracking-label uppercase leading-relaxed text-charcoal-muted">
                TSI · 23.13°N → 3.87°N
              </p>
            </div>
          </div>

          {/* bottom charcoal colophon */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t-2 border-charcoal bg-charcoal px-5 py-3.5 text-paper">
            <p className="font-tech text-[10px] tracking-label uppercase text-paper/75">
              © {new Date().getFullYear()} {site.name} — {t.footer.rights}
            </p>
            <p className="inline-flex items-center gap-2 font-tech text-[10px] font-semibold tracking-label uppercase text-tsi-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-tsi-gold" aria-hidden />
              {t.hero.routeFrom} → {t.hero.routeTo}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

