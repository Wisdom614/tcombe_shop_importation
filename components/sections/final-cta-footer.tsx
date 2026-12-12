'use client';

import { MessageCircle, ArrowUp } from 'lucide-react';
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
    <footer className="border-t-2 border-charcoal bg-paper">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-extrabold tracking-tight text-charcoal">
              Tchombé <span className="text-tsi-green">Shop</span> Import
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-charcoal-muted">
              {t.footer.tagline}
            </p>
            <p className="mt-4 font-tech text-[11px] tracking-label uppercase text-charcoal-muted">
              {site.location}
            </p>
          </div>

          <nav className="md:col-span-3" aria-label={t.footer.navTitle}>
            <h3 className="font-tech text-[11px] tracking-label uppercase text-tsi-green font-bold">
              {t.footer.navTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {t.nav.items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-charcoal/80 transition-colors hover:text-tsi-green"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h3 className="font-tech text-[11px] tracking-label uppercase text-tsi-green font-bold">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
              <li>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-tsi-green"
                >
                  WhatsApp · {site.whatsappDisplay}
                </a>
              </li>
              {t.footer.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-tsi-green"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-tech text-[11px] tracking-label uppercase text-tsi-green font-bold">
              {t.footer.langTitle}
            </h3>
            <div className="mt-4">
              <LanguageSwitcher />
            </div>
            <a
              href="#accueil"
              className="mt-6 inline-flex items-center gap-1.5 font-tech text-[10px] tracking-label uppercase text-charcoal-muted transition-colors hover:text-tsi-green"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              {t.footer.backToTop}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-charcoal/10 pt-6">
          <p className="font-tech text-[10px] tracking-label uppercase text-charcoal-muted">
            © {new Date().getFullYear()} {site.name} — {t.footer.rights}
          </p>
          <p className="font-tech text-[10px] tracking-label uppercase text-charcoal-muted">
            {t.hero.routeFrom} → {t.hero.routeTo}
          </p>
        </div>
      </div>
    </footer>
  );
}

