'use client';

import { MessageCircle, Camera, Link2, MapPin } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { useLanguage } from '@/lib/i18n/language-provider';
import { waLink } from '@/lib/site';

export function EnquirySection() {
  const { t } = useLanguage();
  const msg =
    "Bonjour TSI, je souhaite demander un produit. Voici les détails : marque, modèle, caractéristiques :";

  return (
    <section id="demander-produit-panel" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="font-display text-3xl md:text-5xl leading-[1.06] tracking-tightest font-extrabold text-charcoal">
                {t.enquiry.title}
              </h2>
              <p className="mt-4 text-base md:text-lg leading-relaxed text-charcoal-muted">
                {t.enquiry.lead}
              </p>
              <a
                href={waLink(msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-tsi-green px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-tsi-green-deep hover:shadow-lg active:scale-95"
              >
                <MessageCircle className="h-4 w-4" />
                {t.enquiry.whatsapp}
              </a>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <ol className="space-y-4">
              {t.enquiry.steps.map((step, i) => (
                <Reveal key={step} delay={i * 90}>
                  <li className="flex items-center gap-4 border-2 border-charcoal bg-card px-5 py-4 shadow-[5px_5px_0_0_#171717] transition-transform duration-200 hover:-translate-y-0.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tsi-green-soft text-tsi-green-deep">
                      {i === 0 ? (
                        <Camera className="h-4.5 w-4.5" strokeWidth={1.9} />
                      ) : i === 1 ? (
                        <Link2 className="h-4.5 w-4.5" strokeWidth={1.9} />
                      ) : (
                        <MapPin className="h-4.5 w-4.5" strokeWidth={1.9} />
                      )}
                    </span>
                    <span className="text-sm md:text-base text-charcoal leading-relaxed">
                      {step}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

