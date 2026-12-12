'use client';

import { PackageSearch, FileText, HandCoins, PackageCheck } from 'lucide-react';
import { SectionHeader } from '@/components/ui/section-header';
import { Reveal } from '@/components/ui/reveal';
import { useLanguage } from '@/lib/i18n/language-provider';

const icons = [PackageSearch, FileText, HandCoins, PackageCheck];

export function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section id="comment-ca-marche" className="bg-paper-dim py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeader index={t.steps.index} title={t.steps.title} lead={t.steps.lead} />
        </Reveal>

        <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* connecting route line (desktop) */}
          <svg
            aria-hidden
            className="pointer-events-none absolute -top-4 left-0 hidden lg:block h-8 w-full"
            viewBox="0 0 1200 32"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M60 16 C 260 -8, 340 30, 600 12 S 940 28, 1140 12"
              stroke="#16834A"
              strokeWidth="2"
              strokeLinecap="round"
              className="route-dash-slow"
            />
          </svg>

          {t.steps.items.map((step, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={step.num} delay={i * 100} className="relative">
                <div className="group h-full">
                  <div className="flex items-center gap-4">
                    <span className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-charcoal bg-paper font-display text-lg font-extrabold text-charcoal shadow-[3px_3px_0_0_#171717] transition-all duration-300 group-hover:bg-tsi-green group-hover:text-paper">
                      {step.num}
                    </span>
                    <span className="h-px flex-1 bg-charcoal/15" />
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-tsi-green-soft text-tsi-green-deep transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{step.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <p className="mt-12 max-w-2xl border-l-4 border-tsi-gold bg-paper px-5 py-4 text-sm leading-relaxed text-charcoal-muted">
            {t.steps.depositNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
