'use client';

import { Plane, PackageCheck, Wallet, Truck } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { useLanguage } from '@/lib/i18n/language-provider';

const icons = [Plane, PackageCheck, Wallet, Truck];

export function TrustStrip() {
  const { t } = useLanguage();
  return (
    <section aria-label="Informations pratiques" className="relative">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-2 border-charcoal bg-charcoal text-paper shadow-[8px_8px_0_0_#D5AA42]">
          {t.strip.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal
                key={item}
                delay={i * 80}
                className={`flex items-center gap-4 px-6 py-5 ${
                  i < t.strip.items.length - 1
                    ? 'border-b sm:border-b-0 sm:border-r border-paper/15'
                    : ''
                } ${i < 2 ? 'sm:border-b lg:border-b-0' : ''} ${i === 1 ? 'sm:border-r lg:border-r' : ''}`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-tsi-gold/60 text-tsi-gold">
                  <Icon className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <span className="font-tech text-[11px] md:text-xs tracking-label uppercase leading-relaxed text-paper/90">
                  {item}
                </span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
