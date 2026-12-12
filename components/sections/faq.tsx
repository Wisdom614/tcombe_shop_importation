'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { SectionHeader } from '@/components/ui/section-header';
import { Reveal } from '@/components/ui/reveal';
import { useLanguage } from '@/lib/i18n/language-provider';

export function Faq() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-paper-dim py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeader index={t.faq.index} title={t.faq.title} />
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <div className="border-2 border-charcoal bg-card shadow-[8px_8px_0_0_#171717] divide-y-2 divide-charcoal/10">
              {t.faq.items.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-paper-dim/60"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-tech text-[10px] font-bold text-tsi-green">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-base md:text-lg font-bold text-charcoal">
                          {item.question}
                        </span>
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-charcoal transition-all duration-300 ${
                          isOpen ? 'bg-tsi-green border-tsi-green text-paper rotate-45' : 'text-charcoal'
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 pl-[3.4rem] text-sm leading-relaxed text-charcoal-muted">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
