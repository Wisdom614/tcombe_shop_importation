'use client';

import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { TsiLogo } from '@/components/brand/tsi-logo';
import { LanguageSwitcher } from '@/components/ui/language-switcher';
import { useLanguage } from '@/lib/i18n/language-provider';
import { site, waLink } from '@/lib/site';

export function SiteNav() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-paper/95 backdrop-blur border-b border-charcoal/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between gap-4">
          <a href="#accueil" className="flex items-center gap-3" aria-label={site.name}>
            <TsiLogo size={scrolled ? 36 : 44} />
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-base font-extrabold tracking-tight">
                Tchombé <span className="text-tsi-green">Shop</span>
              </span>
              <span className="font-tech text-[9px] tracking-label uppercase text-charcoal-muted mt-1">
                Import · Yaoundé
              </span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Principal">
            {t.nav.items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative font-tech text-[12px] tracking-label uppercase text-charcoal/80 hover:text-charcoal transition-colors"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-tsi-green transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-tsi-green px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-tsi-green-deep hover:shadow-md active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              {t.nav.cta}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center rounded-full border border-charcoal/20 p-2 text-charcoal transition-colors hover:bg-charcoal hover:text-paper"
              aria-expanded={open}
              aria-label={open ? t.nav.close : t.nav.menu}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden border-t border-charcoal/10 bg-paper transition-[max-height,opacity] duration-300 ${
          open ? 'max-h-[480px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="px-5 py-6 flex flex-col gap-1" aria-label="Mobile">
          {t.nav.items.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-3 py-3 border-b border-charcoal/10 font-display text-2xl font-bold tracking-tight text-charcoal"
            >
              <span className="font-tech text-[10px] text-tsi-green">
                {String(i + 1).padStart(2, '0')}
              </span>
              {item.label}
            </a>
          ))}
          <div className="flex items-center justify-between pt-5">
            <LanguageSwitcher />
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-tsi-green px-5 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              {t.nav.cta}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
