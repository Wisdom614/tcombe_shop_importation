'use client';

import { Globe2, Users, FileText, Ship, Truck } from 'lucide-react';
import { SectionHeader } from '@/components/ui/section-header';
import { Reveal } from '@/components/ui/reveal';
import { useLanguage } from '@/lib/i18n/language-provider';
import { TsiStamp } from '@/components/brand/tsi-logo';

const icons = [Globe2, Users, FileText, Ship, Truck];

export function WhyTsi() {
  const { t } = useLanguage();

  return (
    <section id="a-propos" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeader index={t.why.index} title={t.why.title} />
            </Reveal>
            <Reveal delay={120} className="relative mt-6 hidden lg:block">
              <div className="relative inline-block rotate-[-4deg]">
                <TsiStamp
                  text="YAOUNDÉ · CAMEROUN · TSI · IMPORT · "
                  size={150}
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y-2 divide-charcoal/10 border-y-2 border-charcoal/10">
              {t.why.items.map((item, i) => {
                const Icon = icons[i];
                return (
                  <Reveal key={item.title} delay={i * 70}>
                    <li className="group flex items-start gap-5 py-5 transition-colors md:items-center">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-charcoal bg-paper text-charcoal transition-all duration-300 group-hover:bg-tsi-gold group-hover:border-tsi-gold group-hover:text-charcoal">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <div>
                        <h3 className="font-display text-lg md:text-xl font-bold text-charcoal">
                          <span className="font-tech text-[10px] tracking-label text-tsi-red mr-3 align-middle">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-charcoal-muted">
                          {item.text}
                        </p>
                      </div>
                    </li>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
